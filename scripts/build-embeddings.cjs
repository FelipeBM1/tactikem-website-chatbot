const fs = require("fs")
const path = require("path")
const dotenv = require("dotenv")

const OpenAIImport = require("openai")
const OpenAI = OpenAIImport.default || OpenAIImport

const ROOT_DIR = process.cwd()

dotenv.config({
  path: path.join(ROOT_DIR, ".env.local"),
})

const CHUNKS_PATH = path.join(ROOT_DIR, "data", "tactikem", "chunks.json")
const EMBEDDINGS_PATH = path.join(
  ROOT_DIR,
  "data",
  "tactikem",
  "embeddings.json"
)

const OPENAI_API_KEY = process.env.OPENAI_API_KEY?.trim()
const EMBEDDING_MODEL =
  process.env.OPENAI_EMBEDDING_MODEL || "text-embedding-3-small"

function hasValidKey() {
  if (!OPENAI_API_KEY) return false
  if (OPENAI_API_KEY.includes("TU_API_KEY")) return false
  if (!OPENAI_API_KEY.startsWith("sk-")) return false
  return true
}

function chunkTextForEmbedding(chunk) {
  return `
Documento: ${chunk.title}
Fabricante: ${chunk.manufacturer_id}
Categoría: ${chunk.category_id}
Archivo: ${chunk.file_name}

Texto:
${chunk.text}
`.trim()
}

async function main() {
  if (!hasValidKey()) {
    console.error(
      "No hay una OPENAI_API_KEY válida. Revisa tu archivo .env.local."
    )
    process.exit(1)
  }

  if (!fs.existsSync(CHUNKS_PATH)) {
    console.error("No existe data/tactikem/chunks.json")
    process.exit(1)
  }

  const chunks = JSON.parse(fs.readFileSync(CHUNKS_PATH, "utf8"))

  if (!Array.isArray(chunks) || chunks.length === 0) {
    console.error("chunks.json está vacío.")
    process.exit(1)
  }

  const openai = new OpenAI({
    apiKey: OPENAI_API_KEY,
  })

  const records = []
  const batchSize = 20

  console.log(`Generando embeddings con modelo: ${EMBEDDING_MODEL}`)
  console.log(`Total de chunks: ${chunks.length}`)

  for (let i = 0; i < chunks.length; i += batchSize) {
    const batch = chunks.slice(i, i + batchSize)

    const input = batch.map(chunkTextForEmbedding)

    try {
      const response = await openai.embeddings.create({
        model: EMBEDDING_MODEL,
        input,
      })

      response.data.forEach((item, index) => {
        const chunk = batch[index]

        records.push({
          chunk_id: chunk.id,
          document_id: chunk.document_id,
          file_name: chunk.file_name,
          title: chunk.title,
          manufacturer_id: chunk.manufacturer_id,
          category_id: chunk.category_id,
          embedding: item.embedding,
        })
      })

      console.log(`OK: ${Math.min(i + batchSize, chunks.length)} / ${chunks.length}`)
    } catch (error) {
      console.error("Error generando embeddings:", error?.message || error)

      if (
        error?.status === 429 ||
        error?.code === "insufficient_quota" ||
        String(error?.message || "").toLowerCase().includes("quota")
      ) {
        console.error(
          "Tu cuenta no tiene cuota/créditos suficientes. Agrega saldo en Billing de OpenAI y vuelve a ejecutar este script."
        )
      }

      process.exit(1)
    }
  }

  const output = {
    model: EMBEDDING_MODEL,
    created_at: new Date().toISOString(),
    total_chunks: chunks.length,
    total_embeddings: records.length,
    records,
  }

  fs.writeFileSync(EMBEDDINGS_PATH, JSON.stringify(output, null, 2), "utf8")

  console.log("\nEmbeddings generados correctamente.")
  console.log(`Archivo creado: ${EMBEDDINGS_PATH}`)
}

main()