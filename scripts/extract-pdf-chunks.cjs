const fs = require("fs")
const path = require("path")
const pdfParseModule = require("pdf-parse")

const pdfParse =
  typeof pdfParseModule === "function"
    ? pdfParseModule
    : pdfParseModule.default

if (typeof pdfParse !== "function") {
  throw new Error(
    "pdf-parse no se pudo cargar como función. Ejecuta: npm uninstall pdf-parse && npm install pdf-parse@1.1.1"
  )
}

const ROOT_DIR = process.cwd()

const DOCUMENTS_PATH = path.join(
  ROOT_DIR,
  "data",
  "tactikem",
  "documents.json"
)

const CHUNKS_PATH = path.join(ROOT_DIR, "data", "tactikem", "chunks.json")

const REPORT_PATH = path.join(
  ROOT_DIR,
  "data",
  "tactikem",
  "extraction-report.json"
)

function cleanText(text) {
  return String(text || "")
    .replace(/\r/g, " ")
    .replace(/\n+/g, "\n")
    .replace(/[ \t]+/g, " ")
    .replace(/\u0000/g, "")
    .trim()
}

function splitTextIntoChunks(text, maxLength = 1400, overlap = 180) {
  const cleaned = cleanText(text)

  if (!cleaned) return []

  const chunks = []
  let start = 0

  while (start < cleaned.length) {
    let end = start + maxLength

    if (end < cleaned.length) {
      const lastSpace = cleaned.lastIndexOf(" ", end)
      if (lastSpace > start) end = lastSpace
    }

    const chunk = cleaned.slice(start, end).trim()

    if (chunk.length > 80) {
      chunks.push(chunk)
    }

    start = end - overlap

    if (start < 0) start = 0
    if (start >= cleaned.length) break
  }

  return chunks
}

async function extractPdfText(fileAbsolutePath) {
  const dataBuffer = fs.readFileSync(fileAbsolutePath)

  const data = await pdfParse(dataBuffer)

  return {
    text: cleanText(data.text || ""),
    pages: data.numpages || null,
    info: data.info || {},
  }
}

async function main() {
  if (!fs.existsSync(DOCUMENTS_PATH)) {
    throw new Error(`No existe documents.json en: ${DOCUMENTS_PATH}`)
  }

  const documents = JSON.parse(fs.readFileSync(DOCUMENTS_PATH, "utf8"))

  const allChunks = []
  const report = []

  for (const document of documents) {
    const fileAbsolutePath = path.join(ROOT_DIR, document.local_path)

    console.log(`\nLeyendo PDF: ${document.file_name}`)

    if (!fs.existsSync(fileAbsolutePath)) {
      console.warn(`No se encontró el archivo: ${fileAbsolutePath}`)

      report.push({
        document_id: document.id,
        file_name: document.file_name,
        status: "not_found",
        chunks: 0,
      })

      continue
    }

    try {
      const extracted = await extractPdfText(fileAbsolutePath)

      if (!extracted.text || extracted.text.length < 50) {
        console.warn(
          `El PDF fue leído, pero no se extrajo texto suficiente. Puede ser un PDF escaneado o basado en imágenes.`
        )

        report.push({
          document_id: document.id,
          file_name: document.file_name,
          status: "empty_text",
          pages: extracted.pages,
          text_length: extracted.text.length,
          chunks: 0,
        })

        continue
      }

      const textChunks = splitTextIntoChunks(extracted.text)

      textChunks.forEach((chunkText, chunkIndex) => {
        allChunks.push({
          id: `${document.id}-chunk-${chunkIndex + 1}`,
          document_id: document.id,
          title: document.title,
          manufacturer_id: document.manufacturer_id,
          category_id: document.category_id,
          type: document.type,
          language: document.language,
          file_name: document.file_name,
          file_path: document.file_path,
          local_path: document.local_path,
          page: null,
          chunk_index: chunkIndex + 1,
          text: chunkText,
          metadata: {
            source: document.file_name,
            local_path: document.local_path,
            extract_for_chatbot: document.extract_for_chatbot ?? true,
            extract_products: document.extract_products ?? false,
            has_visual_card: document.has_visual_card ?? true,
            total_pages: extracted.pages,
          },
        })
      })

      report.push({
        document_id: document.id,
        file_name: document.file_name,
        status: "ok",
        pages: extracted.pages,
        text_length: extracted.text.length,
        chunks: textChunks.length,
      })

      console.log(
        `OK: ${extracted.pages || "sin dato"} páginas, ${
          extracted.text.length
        } caracteres, ${textChunks.length} fragmentos`
      )
    } catch (error) {
      console.error(`Error leyendo ${document.file_name}:`, error.message)

      report.push({
        document_id: document.id,
        file_name: document.file_name,
        status: "error",
        error: error.message,
        chunks: 0,
      })
    }
  }

  fs.writeFileSync(CHUNKS_PATH, JSON.stringify(allChunks, null, 2), "utf8")
  fs.writeFileSync(REPORT_PATH, JSON.stringify(report, null, 2), "utf8")

  console.log("\nExtracción terminada.")
  console.log(`Chunks guardados en: ${CHUNKS_PATH}`)
  console.log(`Reporte guardado en: ${REPORT_PATH}`)
  console.log(`Total de chunks generados: ${allChunks.length}`)
}

main().catch((error) => {
  console.error("Error general:", error)
  process.exit(1)
})