"use client"

import { useState } from "react"
import { Search, Trash2, ChevronDown } from "lucide-react"
import Header from "@/components/header"
import Footer from "@/components/footer"
import WhatsAppButton, { ScrollToTopButton } from "@/components/whatsapp-button"

export default function EncuentraTuIngredientePage() {
  const [searchTerm, setSearchTerm] = useState("")

  const clearSearch = () => {
    setSearchTerm("")
  }

  const scrollToSearch = () => {
    const section = document.getElementById("search-section")
    section?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <main className="min-h-screen bg-white">
      <Header />

      {/* Hero Section with Video */}
      <section className="relative h-screen pt-20">
        <div className="relative h-full overflow-hidden bg-[#0a1628]">
          {/* Background Video */}
          <video
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            className="absolute inset-0 h-full w-full object-cover"
          >
            <source
              src="/Encuentra-ingrediente/Ingredientes-Video.mp4"
              type="video/mp4"
            />
            Tu navegador no soporta videos HTML5.
          </video>

          {/* Scroll indicator */}
          <button
            onClick={scrollToSearch}
            className="absolute bottom-8 left-1/2 z-20 -translate-x-1/2 text-white/80 transition-colors hover:text-white"
            aria-label="Bajar a la búsqueda"
          >
            <ChevronDown className="h-8 w-8 animate-bounce" />
          </button>
        </div>
      </section>

      {/* Search Section */}
      <section id="search-section" className="bg-white px-4 py-16">
        <div className="mx-auto max-w-4xl text-center">
          <p className="mb-2 text-lg font-semibold text-[#0d5c4b]">
            #PersonalizaTuFormulación
          </p>

          <p className="mb-8 text-gray-600">
            Explora nuestra amplia gama de ingredientes para encontrar el que
            mejor se adapte a tus necesidades.
          </p>

          <h2 className="mb-8 text-2xl font-semibold text-gray-800 md:text-3xl">
            ¡Encuentra el ingrediente de tu interés!
          </h2>

          <div className="mx-auto flex max-w-3xl items-center overflow-hidden rounded-lg border-2 border-[#0d5c4b]">
            <input
              type="text"
              placeholder="Busca por: INCI Name, Función, Aplicación, Solubilidad, Origen, Fabricante..."
              className="flex-1 px-6 py-4 text-sm text-gray-600 outline-none md:text-base"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />

            <button
              className="bg-[#0d5c4b] px-6 py-4 text-white transition-colors hover:bg-[#064035]"
              aria-label="Buscar"
            >
              <Search className="h-5 w-5" />
            </button>

            <button
              onClick={clearSearch}
              className="border-l border-[#064035] bg-[#0d5c4b] px-6 py-4 text-white transition-colors hover:bg-[#064035]"
              aria-label="Limpiar búsqueda"
            >
              <Trash2 className="h-5 w-5" />
            </button>
          </div>
        </div>
      </section>

      <Footer />
      <WhatsAppButton />
      <ScrollToTopButton />
    </main>
  )
}