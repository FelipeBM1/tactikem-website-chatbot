"use client"

import { useEffect, useRef, useState } from "react"
import { Bot, Send, X, Loader2 } from "lucide-react"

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

type Message = {
  role: "user" | "assistant"
  content: string
  sources?: Source[]
  productCards?: ProductCard[]
}

export default function ChatbotRAG() {
  const [isOpen, setIsOpen] = useState(false)
  const [input, setInput] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement | null>(null)

  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content:
        "¡Hola! Soy el asistente técnico-comercial de Tactikem. Puedo ayudarte con ingredientes, catálogos, fabricantes, aplicaciones, INCI, funciones, solubilidad, origen, contacto y navegación de la página. ¿Qué estás buscando?",
      productCards: [],
      sources: [],
    },
  ])

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages, isLoading])

  const sendMessage = async () => {
    const userMessage = input.trim()

    if (!userMessage || isLoading) return

    const nextMessages: Message[] = [
      ...messages,
      {
        role: "user",
        content: userMessage,
      },
    ]

    setInput("")
    setMessages(nextMessages)
    setIsLoading(true)

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: userMessage,
          history: nextMessages
            .filter((msg) => msg.role === "user" || msg.role === "assistant")
            .slice(-8)
            .map((msg) => ({
              role: msg.role,
              content: msg.content,
            })),
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || "Error consultando el chatbot.")
      }

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: data.answer || "No encontré una respuesta disponible.",
          sources: data.sources || [],
          productCards: data.productCards || [],
        },
      ])
    } catch (error) {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            "Ocurrió un error consultando la base documental. Revisa que la API Key esté configurada, que tengas saldo disponible en OpenAI y que chunks.json tenga información extraída de los PDF.",
          sources: [],
          productCards: [],
        },
      ])
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <>
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-28 right-6 z-[99999] flex h-16 w-16 items-center justify-center rounded-full bg-[#0d5c4b] text-white shadow-2xl transition-colors hover:bg-[#064035]"
          aria-label="Abrir chatbot Tactikem"
        >
          <Bot className="h-8 w-8" />
        </button>
      )}

      {isOpen && (
        <div className="fixed bottom-28 right-6 z-[99999] flex h-[620px] w-[420px] max-w-[calc(100vw-2rem)] flex-col overflow-hidden rounded-2xl bg-white shadow-2xl">
          {/* Header */}
          <div className="flex items-center justify-between bg-[#0d5c4b] px-4 py-3 text-white">
            <div>
              <h3 className="text-sm font-bold">Asistente Tactikem</h3>
              <p className="text-xs text-white/80">IA técnico-comercial</p>
            </div>

            <button
              onClick={() => setIsOpen(false)}
              className="rounded-full p-1 transition-colors hover:bg-white/20"
              aria-label="Cerrar chatbot"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 space-y-4 overflow-y-auto bg-[#f5f5f0] p-4">
            {messages.map((message, index) => (
              <div
                key={index}
                className={`flex ${
                  message.role === "user" ? "justify-end" : "justify-start"
                }`}
              >
                <div
                  className={`max-w-[95%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                    message.role === "user"
                      ? "bg-[#0d5c4b] text-white"
                      : "bg-white text-gray-800 shadow-sm"
                  }`}
                >
                  <p className="whitespace-pre-line">{message.content}</p>

                  {/* Product Cards */}
                  {message.productCards && message.productCards.length > 0 && (
                    <div className="mt-4 grid gap-3">
                      {message.productCards.map((product, productIndex) => (
                        <div
                          key={`${product.name}-${productIndex}`}
                          className="rounded-2xl border border-[#0d5c4b] bg-white p-4 text-left text-xs text-gray-800"
                        >
                          <h4 className="mb-3 text-center text-sm font-bold uppercase text-[#0d5c4b]">
                            {product.name}
                          </h4>

                          {product.inci && (
                            <div className="mb-2 rounded-xl bg-gray-100 p-3">
                              <p className="font-bold">INCI</p>
                              <p>{product.inci}</p>
                            </div>
                          )}

                          {(product.function || product.application) && (
                            <div className="mb-2 rounded-xl bg-gray-100 p-3">
                              {product.function && (
                                <>
                                  <p className="font-bold">Función</p>
                                  <p>{product.function}</p>
                                </>
                              )}

                              {product.application && (
                                <>
                                  <p className="mt-2 font-bold">Aplicación</p>
                                  <p>{product.application}</p>
                                </>
                              )}
                            </div>
                          )}

                          {product.properties && (
                            <div className="mb-2 rounded-xl bg-gray-100 p-3">
                              <p className="font-bold">Propiedades</p>
                              <p>{product.properties}</p>
                            </div>
                          )}

                          {(product.recommendedDose ||
                            product.solubility ||
                            product.origin ||
                            product.manufacturer) && (
                            <div className="rounded-xl bg-gray-100 p-3">
                              {product.recommendedDose && (
                                <p>
                                  <span className="font-bold">
                                    Dosis recomendada:
                                  </span>{" "}
                                  {product.recommendedDose}
                                </p>
                              )}

                              {product.solubility && (
                                <p>
                                  <span className="font-bold">
                                    Solubilidad:
                                  </span>{" "}
                                  {product.solubility}
                                </p>
                              )}

                              {product.origin && (
                                <p>
                                  <span className="font-bold">Origen:</span>{" "}
                                  {product.origin}
                                </p>
                              )}

                              {product.manufacturer && (
                                <p>
                                  <span className="font-bold">Fabricante:</span>{" "}
                                  {product.manufacturer}
                                </p>
                              )}
                            </div>
                          )}

                          {product.sourceFilePath && (
                            <a
                              href={product.sourceFilePath}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="mt-3 block text-center text-xs font-semibold text-[#0d5c4b] underline hover:text-[#064035]"
                            >
                              Ver fuente técnica
                            </a>
                          )}
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Sources */}
                  {message.sources && message.sources.length > 0 && (
                    <div className="mt-3 border-t border-gray-200 pt-2">
                      <p className="mb-2 text-xs font-bold text-gray-700">
                        Fuentes consultadas:
                      </p>

                      <div className="space-y-1">
                        {message.sources.map((source, sourceIndex) => (
                          <a
                            key={`${source.file_name}-${source.file_path}-${sourceIndex}`}
                            href={source.file_path}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="block text-xs text-[#0d5c4b] underline hover:text-[#064035]"
                          >
                            {source.title}
                          </a>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}

            {isLoading && (
              <div className="flex justify-start">
                <div className="flex items-center gap-2 rounded-2xl bg-white px-4 py-3 text-sm text-gray-700 shadow-sm">
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Consultando documentos técnicos...
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="border-t bg-white p-3">
            <div className="flex items-center gap-2">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    sendMessage()
                  }
                }}
                placeholder="Pregunta por ingredientes, función, INCI..."
                className="flex-1 rounded-full border border-gray-300 px-4 py-2 text-sm outline-none focus:border-[#0d5c4b]"
              />

              <button
                onClick={sendMessage}
                disabled={isLoading}
                className="flex h-10 w-10 items-center justify-center rounded-full bg-[#0d5c4b] text-white transition-colors hover:bg-[#064035] disabled:opacity-60"
                aria-label="Enviar mensaje"
              >
                <Send className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}