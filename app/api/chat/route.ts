import { NextResponse } from "next/server"
import fs from "fs"
import path from "path"
import OpenAI from "openai"

export const runtime = "nodejs"

type ChatMessage = {
  role: "user" | "assistant"
  content: string
}

type Chunk = {
  id: string
  document_id: string
  title: string
  manufacturer_id: string
  category_id: string
  type: string
  language: string
  file_name: string
  file_path: string
  local_path: string
  page: number | null
  chunk_index: number
  text: string
}

type Source = {
  title: string
  file_name: string
  file_path: string
  manufacturer_id: string
  category_id: string
}

type ProductCard = {
  name: string
  inci?: string
  function?: string
  application?: string
  properties?: string
  recommendedDose?: string
  solubility?: string
  origin?: string
  manufacturer?: string
  sourceTitle?: string
  sourceFilePath?: string
}

type EmbeddingsFile = {
  model: string
  created_at: string
  total_chunks: number
  total_embeddings: number
  records: {
    chunk_id: string
    document_id: string
    file_name: string
    title: string
    manufacturer_id: string
    category_id: string
    embedding: number[]
  }[]
}

type WebLink = {
  title: string
  url: string
  description: string
  keywords: string[]
  category: string
}

let openAIDisabledUntil = 0
const OPENAI_COOLDOWN_MS = 5 * 60 * 1000

const GOOGLE_MAPS_URL =
  "https://www.google.com/maps/place/TACTIKEM+SAS/@4.714307,-74.242463,14z/data=!4m10!1m2!2m1!1stactikem!3m6!1s0x8e3f7821e7c71d5f:0xc73edf223a2323d8!8m2!3d4.7139036!4d-74.2435354!15sCgh0YWN0aWtlbZIBEGNvcnBvcmF0ZV9vZmZpY2XgAQA!16s%2Fg%2F11dfr1hv1n?hl=es-US&entry=ttu"

const CONTACT_EMAIL = "servicio.cliente@tactikem.com"
const CONTACT_PHONE = "+576018933212"
const WHATSAPP_URL = "/contactenos"

const WEB_LINKS: WebLink[] = [
  {
    title: "Inicio",
    url: "/",
    description:
      "Página principal de Tactikem. Aquí encuentras el video principal, información general de la empresa y acceso a las secciones principales.",
    keywords: ["inicio", "home", "principal", "pagina principal", "video"],
    category: "web",
  },
  {
    title: "Sobre nosotros",
    url: "/#quienes-somos",
    description:
      "Sección donde se presenta a Tactikem como empresa colombiana con trayectoria en la comercialización de ingredientes para los sectores cosmético, farmacéutico e industrial.",
    keywords: ["sobre nosotros", "quienes somos", "empresa", "historia", "tactikem"],
    category: "web",
  },
  {
    title: "Por qué elegir Tactikem",
    url: "/#por-que-elegirnos",
    description:
      "Sección que explica las razones para elegir Tactikem: innovación, servicio, calidad, asesoría técnica y soluciones para clientes.",
    keywords: ["por que elegir", "calidad", "servicio", "innovacion", "tendencia", "asesoria"],
    category: "web",
  },
  {
    title: "Nuestros ingredientes",
    url: "/#nuestros-ingredientes",
    description:
      "Sección visual de ingredientes y aplicaciones como activos cosméticos, origen marino, origen vegetal, activos capilares, make up, nail care y hair care.",
    keywords: ["nuestros ingredientes", "ingredientes", "activos", "origen marino", "origen vegetal"],
    category: "web",
  },
  {
    title: "Nuestras representadas",
    url: "/nuestras-representadas",
    description:
      "Página donde se muestran las marcas representadas por Tactikem, su portafolio, imágenes, catálogos y botones de Ver más.",
    keywords: ["representadas", "marcas", "fabricantes", "proveedores", "portafolio", "catalogos", "catalogo"],
    category: "web",
  },
  {
    title: "Encuentra tu ingrediente",
    url: "/encuentra-tu-ingrediente",
    description:
      "Página para consultar ingredientes de interés. El chatbot también ayuda a encontrar ingredientes mediante preguntas conversacionales.",
    keywords: ["encuentra tu ingrediente", "buscador", "buscar ingrediente", "ingrediente de interes"],
    category: "web",
  },
  {
    title: "Contáctenos",
    url: "/contactenos",
    description: "Página de contacto de Tactikem. Incluye ubicación, datos de contacto y mapa.",
    keywords: ["contacto", "contactenos", "contactar", "datos", "informacion de contacto"],
    category: "contacto",
  },
  {
    title: "Correo Tactikem",
    url: `mailto:${CONTACT_EMAIL}`,
    description: `Correo de atención de Tactikem: ${CONTACT_EMAIL}`,
    keywords: ["correo", "email", "mail", "escribir", "servicio cliente"],
    category: "contacto",
  },
  {
    title: "Teléfono Tactikem",
    url: `tel:${CONTACT_PHONE}`,
    description: "Teléfono de contacto de Tactikem: (+57) 601-8933212.",
    keywords: ["telefono", "llamar", "numero", "celular"],
    category: "contacto",
  },
  {
    title: "Ubicación en Google Maps",
    url: GOOGLE_MAPS_URL,
    description: "Ubicación de Tactikem SAS en Google Maps.",
    keywords: ["ubicacion", "direccion", "mapa", "google maps", "como llegar", "donde queda"],
    category: "contacto",
  },
  {
    title: "WhatsApp",
    url: WHATSAPP_URL,
    description: "Acceso al contacto por WhatsApp o página de contacto.",
    keywords: ["whatsapp", "wasap", "wpp", "chat"],
    category: "contacto",
  },
  {
    title: "Instagram Tactikem",
    url: "https://www.instagram.com/tactikemsas?igsh=anYxNzRvMGJhZmFm",
    description: "Instagram oficial de Tactikem.",
    keywords: ["instagram", "ig", "redes", "redes sociales"],
    category: "redes",
  },
  {
    title: "LinkedIn Tactikem",
    url: "https://www.linkedin.com/company/tactikem/",
    description: "LinkedIn oficial de Tactikem.",
    keywords: ["linkedin", "redes", "redes sociales", "empresa"],
    category: "redes",
  },
]

function normalizeText(text: string) {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^\w\s@.+:/-]/g, " ")
    .replace(/\s+/g, " ")
    .trim()
}

function cleanText(text?: string) {
  if (!text) return undefined
  return text.replace(/\s+/g, " ").trim()
}

function escapeRegex(text: string) {
  return text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
}

function hasValidOpenAIKey() {
  const apiKey = process.env.OPENAI_API_KEY?.trim()

  if (process.env.OPENAI_ENABLED === "false") return false
  if (!apiKey) return false
  if (apiKey.includes("TU_API_KEY")) return false
  if (!apiKey.startsWith("sk-")) return false
  if (Date.now() < openAIDisabledUntil) return false

  return true
}

function markOpenAIUnavailable(error: unknown) {
  const err = error as any
  const message = String(err?.message || "").toLowerCase()
  const code = String(err?.code || "").toLowerCase()
  const status = err?.status

  if (
    status === 429 ||
    code === "insufficient_quota" ||
    message.includes("quota") ||
    message.includes("rate limit")
  ) {
    openAIDisabledUntil = Date.now() + OPENAI_COOLDOWN_MS
    console.warn("OpenAI no tiene cuota disponible o alcanzó límite. Se usará modo local durante 5 minutos.")
    return
  }

  console.warn("OpenAI falló. Se usará modo local:", err?.message || error)
}

function isSimpleGreeting(message: string) {
  const text = normalizeText(message)
  return ["hola", "buenas", "buenos dias", "buenas tardes", "buenas noches", "hello", "hi", "hey"].some(
    (item) => text === item
  )
}

function isSimpleFarewell(message: string) {
  const text = normalizeText(message)
  return ["chao", "adios", "hasta luego", "nos vemos", "gracias", "muchas gracias", "thank you", "thanks", "bye"].some(
    (item) => text === item
  )
}

function isWebsiteQuestion(message: string) {
  const text = normalizeText(message)

  const websiteTerms = [
    "pagina",
    "web",
    "sitio",
    "navegar",
    "seccion",
    "secciones",
    "menu",
    "boton",
    "inicio",
    "home",
    "contacto",
    "contactenos",
    "ubicacion",
    "direccion",
    "telefono",
    "correo",
    "email",
    "mapa",
    "whatsapp",
    "wasap",
    "instagram",
    "linkedin",
    "redes",
    "link",
    "links",
    "enlace",
    "representadas",
    "portafolio",
    "catalogo",
    "catalogos",
    "donde encuentro",
    "como encuentro",
    "donde esta",
    "como llego",
    "como uso",
    "encuentra tu ingrediente",
  ]

  return websiteTerms.some((term) => text.includes(term))
}

function isContactOrLinkQuestion(message: string) {
  const text = normalizeText(message)

  const contactTerms = [
    "contacto",
    "contactenos",
    "contactar",
    "correo",
    "email",
    "telefono",
    "llamar",
    "numero",
    "direccion",
    "ubicacion",
    "mapa",
    "google maps",
    "whatsapp",
    "instagram",
    "linkedin",
    "redes",
    "link",
    "links",
    "enlace",
    "enlaces",
    "pasame",
    "mandame",
  ]

  return contactTerms.some((term) => text.includes(term))
}

function isTechnicalQuestion(message: string) {
  const text = normalizeText(message)

  const technicalTerms = [
    "producto",
    "productos",
    "ingrediente",
    "ingredientes",
    "inci",
    "funcion",
    "aplicacion",
    "propiedades",
    "dosis",
    "solubilidad",
    "origen",
    "fabricante",
    "codif",
    "indyk",
    "koel",
    "vanshi",
    "xinyu",
    "yuking",
    "eg active",
    "clr",
    "manchas",
    "antimanchas",
    "capilar",
    "cabello",
    "pigmento",
    "pigmentos",
    "colorante",
    "antioxidante",
    "marino",
    "vegetal",
    "cosmetica",
    "farmaceutica",
  ]

  return technicalTerms.some((term) => text.includes(term))
}

function shouldShowProductCards(message: string) {
  const text = normalizeText(message)

  const cardTerms = [
    "producto",
    "productos",
    "ingrediente",
    "ingredientes",
    "inci",
    "funcion",
    "aplicacion",
    "propiedades",
    "dosis",
    "solubilidad",
    "origen",
    "fabricante",
    "sirve",
    "sirven",
    "recomienda",
    "recomiendas",
    "manchas",
    "capilar",
    "cabello",
    "pigmento",
    "pigmentos",
    "antioxidante",
  ]

  return cardTerms.some((term) => text.includes(term))
}

function getSearchTerms(message: string) {
  const stopWords = new Set([
    "que",
    "cual",
    "cuales",
    "para",
    "como",
    "con",
    "los",
    "las",
    "una",
    "uno",
    "del",
    "por",
    "tiene",
    "tienen",
    "sobre",
    "dime",
    "me",
    "de",
    "la",
    "el",
    "y",
    "o",
    "en",
    "un",
    "es",
    "son",
    "hay",
    "quiero",
    "busco",
    "necesito",
    "producto",
    "productos",
    "ingrediente",
    "ingredientes",
    "pasame",
    "mandame",
  ])

  return normalizeText(message)
    .split(" ")
    .filter((word) => word.length > 2 && !stopWords.has(word))
}

function expandTerms(terms: string[]) {
  const expanded = new Set(terms)

  if (terms.includes("manchas")) {
    expanded.add("antimanchas")
    expanded.add("melanorreductor")
    expanded.add("clarificante")
    expanded.add("uniformidad")
    expanded.add("tez")
    expanded.add("pigmentacion")
    expanded.add("fotoenvejecimiento")
  }

  if (terms.includes("capilar") || terms.includes("cabello")) {
    expanded.add("hair")
    expanded.add("color")
    expanded.add("dye")
    expanded.add("tinte")
    expanded.add("capilares")
  }

  if (terms.includes("antioxidante")) {
    expanded.add("antioxidant")
    expanded.add("oxidacion")
    expanded.add("radicales")
  }

  if (terms.includes("pigmento") || terms.includes("pigmentos")) {
    expanded.add("pigments")
    expanded.add("colorants")
    expanded.add("colours")
    expanded.add("colorantes")
  }

  return Array.from(expanded)
}

function scoreChunkKeyword(chunk: Chunk, terms: string[]) {
  const expandedTerms = expandTerms(terms)

  const textOnly = normalizeText(chunk.text)
  const metadataText = normalizeText(`${chunk.title} ${chunk.manufacturer_id} ${chunk.category_id} ${chunk.file_name}`)

  let score = 0
  let textMatches = 0

  for (const term of expandedTerms) {
    const regex = new RegExp(escapeRegex(term), "g")
    const matches = textOnly.match(regex)

    if (matches) {
      score += matches.length * 8
      textMatches += matches.length
    }

    if (metadataText.includes(term)) {
      score += 2
    }
  }

  const meaningfulTerms = expandedTerms.filter(
    (term) => !["codif", "indyk", "koel", "vanshi", "xinyu", "yuking", "active", "clr"].includes(term)
  )

  if (meaningfulTerms.length > 0 && textMatches === 0) {
    score = 0
  }

  return score
}

function keywordSearch(message: string, chunks: Chunk[]) {
  const terms = getSearchTerms(message)

  if (terms.length === 0) return []

  return chunks
    .map((chunk) => ({
      chunk,
      score: scoreChunkKeyword(chunk, terms),
    }))
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 10)
    .map((item) => item.chunk)
}

function cosineSimilarity(a: number[], b: number[]) {
  let dot = 0
  let normA = 0
  let normB = 0

  for (let i = 0; i < a.length; i++) {
    dot += a[i] * b[i]
    normA += a[i] * a[i]
    normB += b[i] * b[i]
  }

  if (normA === 0 || normB === 0) return 0

  return dot / (Math.sqrt(normA) * Math.sqrt(normB))
}

function loadChunks() {
  const chunksPath = path.join(process.cwd(), "data", "tactikem", "chunks.json")

  if (!fs.existsSync(chunksPath)) return []

  const chunks = JSON.parse(fs.readFileSync(chunksPath, "utf8")) as Chunk[]

  return Array.isArray(chunks) ? chunks : []
}

function loadEmbeddings() {
  const embeddingsPath = path.join(process.cwd(), "data", "tactikem", "embeddings.json")

  if (!fs.existsSync(embeddingsPath)) return null

  const data = JSON.parse(fs.readFileSync(embeddingsPath, "utf8")) as EmbeddingsFile

  if (!data.records || !Array.isArray(data.records)) return null

  return data
}

async function createQueryEmbedding(message: string) {
  if (!hasValidOpenAIKey()) return null

  try {
    const openai = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY!.trim(),
    })

    const response = await openai.embeddings.create({
      model: process.env.OPENAI_EMBEDDING_MODEL || "text-embedding-3-small",
      input: message,
    })

    return response.data[0]?.embedding || null
  } catch (error) {
    markOpenAIUnavailable(error)
    return null
  }
}

async function semanticSearch(message: string, chunks: Chunk[]) {
  const embeddingsData = loadEmbeddings()

  if (!embeddingsData) return null

  const queryEmbedding = await createQueryEmbedding(message)

  if (!queryEmbedding) return null

  const chunkMap = new Map(chunks.map((chunk) => [chunk.id, chunk]))

  const scored = embeddingsData.records
    .map((record) => {
      const chunk = chunkMap.get(record.chunk_id)

      if (!chunk) return null

      return {
        chunk,
        score: cosineSimilarity(queryEmbedding, record.embedding),
      }
    })
    .filter(Boolean) as { chunk: Chunk; score: number }[]

  const results = scored
    .sort((a, b) => b.score - a.score)
    .slice(0, 10)
    .map((item) => item.chunk)

  return results.length > 0 ? results : null
}

async function findRelevantChunks(message: string, chunks: Chunk[]) {
  const semanticResults = await semanticSearch(message, chunks)

  if (semanticResults && semanticResults.length > 0) {
    return semanticResults
  }

  return keywordSearch(message, chunks)
}

function buildChunkSources(chunks: Chunk[]): Source[] {
  const uniqueSources = new Map<string, Chunk>()

  for (const chunk of chunks) {
    if (!uniqueSources.has(chunk.file_name)) {
      uniqueSources.set(chunk.file_name, chunk)
    }
  }

  return Array.from(uniqueSources.values()).map((chunk) => ({
    title: chunk.title,
    file_name: chunk.file_name,
    file_path: chunk.file_path,
    manufacturer_id: chunk.manufacturer_id,
    category_id: chunk.category_id,
  }))
}

function buildWebsiteSources(message: string): Source[] {
  const text = normalizeText(message)

  let matchedLinks = WEB_LINKS.filter((link) =>
    link.keywords.some((keyword) => text.includes(normalizeText(keyword)))
  )

  if (isContactOrLinkQuestion(message)) {
    const contactLinks = WEB_LINKS.filter((link) => ["contacto", "redes"].includes(link.category))
    matchedLinks = [...matchedLinks, ...contactLinks]
  }

  if (matchedLinks.length === 0 && isWebsiteQuestion(message)) {
    matchedLinks = WEB_LINKS.filter((link) =>
      ["Inicio", "Nuestras representadas", "Encuentra tu ingrediente", "Contáctenos"].includes(link.title)
    )
  }

  const unique = new Map<string, WebLink>()

  for (const link of matchedLinks) {
    if (!unique.has(link.url)) {
      unique.set(link.url, link)
    }
  }

  return Array.from(unique.values())
    .slice(0, 8)
    .map((link) => ({
      title: link.title,
      file_name: "Página web Tactikem",
      file_path: link.url,
      manufacturer_id: "tactikem",
      category_id: link.category,
    }))
}

function buildAllSources({
  chunks,
  includeWebsite,
  message,
}: {
  chunks: Chunk[]
  includeWebsite: boolean
  message: string
}) {
  const sources = buildChunkSources(chunks)

  if (includeWebsite) {
    sources.push(...buildWebsiteSources(message))
  }

  const unique = new Map<string, Source>()

  for (const source of sources) {
    const key = `${source.file_name}-${source.file_path}-${source.title}`

    if (!unique.has(key)) {
      unique.set(key, source)
    }
  }

  return Array.from(unique.values())
}

function buildTechnicalContext(chunks: Chunk[]) {
  return chunks
    .map((chunk, index) => {
      const text = chunk.text.length > 1800 ? `${chunk.text.slice(0, 1800)}...` : chunk.text

      return `
[Fuente técnica ${index + 1}]
Documento: ${chunk.title}
Archivo: ${chunk.file_name}
Fabricante: ${chunk.manufacturer_id}
Categoría: ${chunk.category_id}
Texto:
${text}
`.trim()
    })
    .join("\n\n---\n\n")
}

function buildWebsiteContext() {
  return WEB_LINKS.map(
    (link, index) => `
[Enlace web ${index + 1}]
Nombre: ${link.title}
URL: ${link.url}
Categoría: ${link.category}
Descripción: ${link.description}
`.trim()
  ).join("\n\n---\n\n")
}

function firstString(...values: unknown[]) {
  for (const value of values) {
    if (typeof value === "string" && value.trim()) {
      return value.trim()
    }

    if (typeof value === "number") {
      return String(value)
    }
  }

  return undefined
}

function normalizeProductRecord(record: any): ProductCard | null {
  const name = firstString(record.name, record.nombre, record.title, record.titulo, record.product_name, record.producto)

  if (!name) return null

  return {
    name,
    inci: firstString(record.inci, record.INCI, record.nombre_inci, record.inci_name),
    function: firstString(record.function, record.funcion, record.función),
    application: firstString(record.application, record.aplicacion, record.aplicación),
    properties: firstString(record.properties, record.propiedades),
    recommendedDose: firstString(record.recommendedDose, record.dosis_recomendada, record.dosis, record.dose),
    solubility: firstString(record.solubility, record.solubilidad),
    origin: firstString(record.origin, record.origen),
    manufacturer: firstString(record.manufacturer, record.fabricante, record.manufacturer_id),
    sourceTitle: firstString(record.sourceTitle, record.documento, record.document_title),
    sourceFilePath: firstString(record.sourceFilePath, record.file_path, record.pdf),
  }
}

function loadProductsFromJson() {
  const possiblePaths = [
    path.join(process.cwd(), "data", "tactikem", "products.json"),
    path.join(process.cwd(), "data", "tactikem", "productos.json"),
  ]

  for (const filePath of possiblePaths) {
    if (!fs.existsSync(filePath)) continue

    try {
      const raw = JSON.parse(fs.readFileSync(filePath, "utf8"))
      const list = Array.isArray(raw) ? raw : Array.isArray(raw.products) ? raw.products : []

      return list
        .map((item: any) => normalizeProductRecord(item))
        .filter(Boolean) as ProductCard[]
    } catch {
      return []
    }
  }

  return []
}

function scoreProductCard(message: string, product: ProductCard) {
  const terms = expandTerms(getSearchTerms(message))

  const haystack = normalizeText(
    [
      product.name,
      product.inci,
      product.function,
      product.application,
      product.properties,
      product.recommendedDose,
      product.solubility,
      product.origin,
      product.manufacturer,
    ]
      .filter(Boolean)
      .join(" ")
  )

  let score = 0

  for (const term of terms) {
    if (haystack.includes(term)) {
      score += 6
    }

    if (normalizeText(product.name).includes(term)) {
      score += 8
    }

    if (product.manufacturer && normalizeText(product.manufacturer).includes(term)) {
      score += 10
    }
  }

  return score
}

function searchProductCardsFromDatabase(message: string) {
  const products = loadProductsFromJson()

  if (products.length === 0) return []

  return products
    .map((product) => ({
      product,
      score: scoreProductCard(message, product),
    }))
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 6)
    .map((item) => item.product)
}

function extractValueFromBlock(block: string, labels: string[]) {
  for (const label of labels) {
    const regex = new RegExp(`${label}\\s*[:\\-]?\\s*([^\\n]{2,220})`, "i")
    const match = block.match(regex)

    if (match?.[1]) {
      return cleanText(match[1])
    }
  }

  return undefined
}

function extractSolubility(text: string) {
  const normalized = normalizeText(text)

  if (normalized.includes("hydrosoluble") || normalized.includes("water soluble") || normalized.includes("solubilidad agua")) {
    return "Agua / Hydrosoluble"
  }

  if (normalized.includes("liposoluble") || normalized.includes("oil soluble")) {
    return "Liposoluble"
  }

  if (normalized.includes("dispersable") || normalized.includes("dispersible")) {
    return "Dispersable"
  }

  return undefined
}

function extractOrigin(text: string) {
  const normalized = normalizeText(text)

  if (normalized.includes("origen marino") || normalized.includes("marino")) return "Marino"
  if (normalized.includes("origen vegetal") || normalized.includes("vegetal")) return "Vegetal"
  if (normalized.includes("biotecnologico") || normalized.includes("biotecnologia")) return "Biotecnológico"

  return undefined
}

function extractProductCardsFromChunks(message: string, chunks: Chunk[]) {
  const cards: ProductCard[] = []

  for (const chunk of chunks.slice(0, 8)) {
    const text = chunk.text
    const lines = text
      .split(/\n+/)
      .map((line) => line.trim())
      .filter(Boolean)

    const listPattern =
      /^([A-Z0-9][A-Z0-9\s+&.-]{2,45})\s+(Melanorreductor|Antimanchas|Clarificante|Uniformidad|Despigmentante|Equilibrio|Antiarrugas|Antioxidante|Pigmentos|Colorantes|Capilar|Reafirmante|Hidratante|Protector|Reparador|Suavizante)(.*)$/i

    for (const line of lines) {
      const match = line.match(listPattern)

      if (match) {
        cards.push({
          name: cleanText(match[1]) || "Producto",
          function: cleanText(`${match[2]} ${match[3] || ""}`),
          manufacturer: chunk.manufacturer_id || undefined,
          sourceTitle: chunk.title,
          sourceFilePath: chunk.file_path,
        })
      }
    }

    const possibleName = lines.find((line) => /^[A-Z0-9][A-Z0-9\s+&.-]{3,45}$/.test(line))
    const inci = extractValueFromBlock(text, ["INCI", "Nombre INCI"])
    const application = extractValueFromBlock(text, ["Aplicación", "Application"])
    const properties = extractValueFromBlock(text, ["Propiedades", "Properties"])
    const dose =
      extractValueFromBlock(text, ["Dosis recomendada", "Dosis", "Cómo utilizarlo", "Como utilizarlo"]) ||
      cleanText(text.match(/\bAl\s+([0-9.,]+\s*%)/i)?.[1])

    if (possibleName && (inci || application || properties || dose)) {
      cards.push({
        name: possibleName,
        inci,
        application,
        properties,
        recommendedDose: dose,
        solubility: extractSolubility(text),
        origin: extractOrigin(text),
        manufacturer: chunk.manufacturer_id || undefined,
        sourceTitle: chunk.title,
        sourceFilePath: chunk.file_path,
      })
    }
  }

  const unique = new Map<string, ProductCard>()

  for (const card of cards) {
    const key = normalizeText(`${card.name}-${card.manufacturer || ""}`)

    if (!unique.has(key)) {
      unique.set(key, card)
    }
  }

  const messageTerms = expandTerms(getSearchTerms(message))

  return Array.from(unique.values())
    .map((card) => ({
      card,
      score: scoreProductCard(message, card) + messageTerms.length,
    }))
    .filter((item) => item.score > 0 || item.card.manufacturer)
    .sort((a, b) => b.score - a.score)
    .slice(0, 6)
    .map((item) => item.card)
}

function buildProductCards(message: string, chunks: Chunk[]) {
  if (!shouldShowProductCards(message)) return []

  const databaseCards = searchProductCardsFromDatabase(message)

  if (databaseCards.length > 0) {
    return databaseCards
  }

  return extractProductCardsFromChunks(message, chunks)
}

function buildProductCardsContext(productCards: ProductCard[]) {
  if (productCards.length === 0) {
    return "No hay tarjetas de producto estructuradas para esta consulta."
  }

  return productCards
    .map(
      (product, index) => `
[Producto ${index + 1}]
Nombre: ${product.name}
INCI: ${product.inci || "No especificado"}
Función: ${product.function || "No especificado"}
Aplicación: ${product.application || "No especificado"}
Propiedades: ${product.properties || "No especificado"}
Dosis recomendada: ${product.recommendedDose || "No especificado"}
Solubilidad: ${product.solubility || "No especificado"}
Origen: ${product.origin || "No especificado"}
Fabricante: ${product.manufacturer || "No especificado"}
`.trim()
    )
    .join("\n\n---\n\n")
}

function extractUsefulLines(message: string, chunks: Chunk[]) {
  const terms = expandTerms(getSearchTerms(message))
  const lines: string[] = []

  for (const chunk of chunks) {
    const rawLines = chunk.text
      .split(/(?<=[.!?])\s+|\n+/)
      .map((line) => line.trim())
      .filter((line) => line.length > 20)

    for (const line of rawLines) {
      const normalizedLine = normalizeText(line)
      const hasMatch = terms.some((term) => normalizedLine.includes(term))

      if (hasMatch && !lines.includes(line)) {
        lines.push(line)
      }
    }
  }

  return lines.slice(0, 12)
}

function websiteFallbackAnswer(message: string) {
  const text = normalizeText(message)

  if (
    text.includes("contacto") ||
    text.includes("contactenos") ||
    text.includes("telefono") ||
    text.includes("correo") ||
    text.includes("email") ||
    text.includes("direccion") ||
    text.includes("ubicacion") ||
    text.includes("mapa") ||
    text.includes("link") ||
    text.includes("enlace")
  ) {
    return {
      answer:
        "Claro. Te dejo abajo los enlaces útiles de contacto de Tactikem. Puedes abrir la página de Contáctenos, escribir al correo, llamar al teléfono, ver la ubicación en Google Maps o acceder a las redes sociales desde Fuentes consultadas.",
      sources: buildWebsiteSources(message),
      productCards: [],
    }
  }

  if (
    text.includes("representadas") ||
    text.includes("marcas") ||
    text.includes("fabricantes") ||
    text.includes("proveedores") ||
    text.includes("catalogo") ||
    text.includes("catalogos") ||
    text.includes("portafolio")
  ) {
    return {
      answer:
        "Para ver las marcas representadas y sus catálogos, entra a la sección “Nuestras representadas”. Allí puedes abrir el portafolio de cada fabricante y consultar sus documentos disponibles. Te dejo el enlace abajo en Fuentes consultadas.",
      sources: buildWebsiteSources(message),
      productCards: [],
    }
  }

  if (text.includes("whatsapp") || text.includes("wasap") || text.includes("wpp")) {
    return {
      answer:
        "El acceso a WhatsApp está disponible como botón flotante en la parte inferior derecha de la página. También te dejo abajo el enlace relacionado en Fuentes consultadas.",
      sources: buildWebsiteSources(message),
      productCards: [],
    }
  }

  return {
    answer:
      "La página de Tactikem está organizada en Inicio, Sobre nosotros, Por qué elegir Tactikem, Nuestros ingredientes, Nuestras representadas, Encuentra tu ingrediente y Contáctenos. Te dejo abajo algunos enlaces útiles para navegar la página.",
    sources: buildWebsiteSources(message),
    productCards: [],
  }
}

function fallbackAnswer({
  message,
  relevantChunks,
  includeWebsite,
  productCards,
}: {
  message: string
  relevantChunks: Chunk[]
  includeWebsite: boolean
  productCards: ProductCard[]
}) {
  if (isSimpleGreeting(message)) {
    return {
      answer:
        "¡Hola! Soy el asistente técnico-comercial de Tactikem. Puedo ayudarte con información sobre ingredientes, catálogos, fabricantes, aplicaciones, INCI, funciones, solubilidad, origen de productos, contacto y navegación de la página web. ¿Qué estás buscando?",
      sources: [],
      productCards: [],
    }
  }

  if (isSimpleFarewell(message)) {
    return {
      answer:
        "¡Con gusto! Gracias por contactar a Tactikem. Si necesitas más información técnica, comercial o ayuda navegando la página, puedes escribirme nuevamente.",
      sources: [],
      productCards: [],
    }
  }

  if (productCards.length > 0) {
    return {
      answer:
        "Encontré productos relacionados con tu consulta. Te los dejo organizados en tarjetas con su información técnica disponible.",
      sources: buildAllSources({
        chunks: relevantChunks,
        includeWebsite,
        message,
      }),
      productCards,
    }
  }

  if (includeWebsite && relevantChunks.length === 0) {
    return websiteFallbackAnswer(message)
  }

  if (relevantChunks.length === 0) {
    return {
      answer:
        "No encontré información suficiente en los documentos técnicos cargados para responder con seguridad. Puedes intentar con otro término como CODIF, Yuking, KOEL, pigmentos, capilar, antioxidante, antimanchas, INCI, solubilidad u origen.",
      sources: buildWebsiteSources(message),
      productCards: [],
    }
  }

  const usefulLines = extractUsefulLines(message, relevantChunks)

  return {
    answer: `
Encontré esta información relacionada en los documentos técnicos de Tactikem:

${usefulLines.map((line) => `- ${line}`).join("\n")}

Para una respuesta técnica definitiva, revisa el catálogo completo o contacta al equipo de Tactikem.
`.trim(),
    sources: buildAllSources({
      chunks: relevantChunks,
      includeWebsite,
      message,
    }),
    productCards: [],
  }
}

async function generateWithOpenAI({
  message,
  history,
  relevantChunks,
  includeWebsite,
  productCards,
}: {
  message: string
  history: ChatMessage[]
  relevantChunks: Chunk[]
  includeWebsite: boolean
  productCards: ProductCard[]
}) {
  if (!hasValidOpenAIKey()) return null

  const technicalContext =
    relevantChunks.length > 0
      ? buildTechnicalContext(relevantChunks)
      : "No se recuperó contexto documental técnico relevante para esta pregunta."

  const websiteContext = buildWebsiteContext()
  const productContext = buildProductCardsContext(productCards)

  const conversationHistory = history
    .slice(-6)
    .map((msg) => `${msg.role === "user" ? "Cliente" : "Asistente"}: ${msg.content}`)
    .join("\n")

  const systemPrompt = `
Eres el asistente técnico-comercial y de navegación web de Tactikem SAS.

Tu estilo debe ser amable, claro, profesional, cercano y útil para clientes comerciales.

Puedes ayudar con:
- saludar y despedirte
- orientar al cliente en la página web
- entregar enlaces útiles
- entregar correo, teléfono, mapa, WhatsApp, Instagram y LinkedIn cuando el cliente lo solicite
- responder preguntas sobre ingredientes, productos, INCI, funciones, aplicaciones, propiedades, dosis, solubilidad, origen y fabricantes
- pedir aclaraciones si la pregunta es ambigua
- recomendar contactar al equipo humano cuando sea necesario

Reglas obligatorias:
1. Para preguntas técnicas o de producto, usa únicamente el contexto documental técnico y las tarjetas de producto entregadas.
2. Para preguntas sobre navegación, contacto o enlaces, usa el contexto web entregado.
3. No inventes productos, precios, disponibilidad, stock, tiempos de entrega ni condiciones comerciales.
4. Si hay tarjetas de producto, menciona que abajo se muestran organizadas con su información técnica.
5. No menciones "chunks", "embeddings", "base vectorial" ni detalles internos.
6. Si entregas enlaces, dile al usuario que puede abrirlos abajo en "Fuentes consultadas".
`.trim()

  const userPrompt = `
Historial reciente de conversación:
${conversationHistory || "No hay historial previo."}

Mensaje actual del cliente:
${message}

Contexto de navegación, contacto y enlaces de la página web:
${websiteContext}

Tarjetas de producto estructuradas:
${productContext}

Contexto documental técnico recuperado:
${technicalContext}

Responde como asistente de Tactikem.
`.trim()

  try {
    const openai = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY!.trim(),
    })

    const response = await openai.responses.create({
      model: process.env.OPENAI_MODEL || "gpt-4.1-mini",
      input: [
        {
          role: "system",
          content: systemPrompt,
        },
        {
          role: "user",
          content: userPrompt,
        },
      ],
    })

    return response.output_text
  } catch (error) {
    markOpenAIUnavailable(error)
    return null
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json()

    const message = String(body.message || "").trim()
    const history = Array.isArray(body.history) ? (body.history as ChatMessage[]) : []

    if (!message) {
      return NextResponse.json({ error: "El mensaje está vacío." }, { status: 400 })
    }

    if (isSimpleGreeting(message)) {
      return NextResponse.json(
        fallbackAnswer({
          message,
          relevantChunks: [],
          includeWebsite: false,
          productCards: [],
        })
      )
    }

    if (isSimpleFarewell(message)) {
      return NextResponse.json(
        fallbackAnswer({
          message,
          relevantChunks: [],
          includeWebsite: false,
          productCards: [],
        })
      )
    }

    const chunks = loadChunks()

    const includeWebsite = isWebsiteQuestion(message) || isContactOrLinkQuestion(message)
    const includeTechnicalDocs = isTechnicalQuestion(message)

    const relevantChunks =
      includeTechnicalDocs && chunks.length > 0 ? await findRelevantChunks(message, chunks) : []

    const productCards =
      includeTechnicalDocs && shouldShowProductCards(message)
        ? buildProductCards(message, relevantChunks.length > 0 ? relevantChunks : chunks)
        : []

    const aiAnswer = await generateWithOpenAI({
      message,
      history,
      relevantChunks,
      includeWebsite,
      productCards,
    })

    if (!aiAnswer) {
      return NextResponse.json(
        fallbackAnswer({
          message,
          relevantChunks,
          includeWebsite,
          productCards,
        })
      )
    }

    return NextResponse.json({
      answer: aiAnswer,
      sources: buildAllSources({
        chunks: relevantChunks,
        includeWebsite,
        message,
      }),
      productCards,
    })
  } catch (error) {
    console.error("Error en /api/chat:", error)

    return NextResponse.json(
      {
        error: "Ocurrió un error procesando la pregunta del chatbot. Revisa la consola del servidor.",
      },
      { status: 500 }
    )
  }
}