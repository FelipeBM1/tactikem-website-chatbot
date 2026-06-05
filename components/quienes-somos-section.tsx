"use client"

import Image from "next/image"
import { Search, Trash2 } from "lucide-react"

export default function QuienesSomosSection() {
  return (
    <section id="quienes-somos" className="bg-white">
      {/* Text intro */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-center">
        <p className="text-gray-700 text-lg leading-relaxed">
          Somos una empresa colombiana con más de 10 años de trayectoria en la
          comercialización de ingredientes para el sector cosmético,
          farmacéutico e industrial.
        </p>
      </div>

      {/* Split image section */}
      <div className="relative w-full h-[400px] md:h-[500px]">
        <div className="grid grid-cols-2 h-full">
          {/* Left - Imagen de mujer */}
          <div className="relative">
            <Image
              src="/Home-principal/Mujer_Fondo_Verde.jpg"
              alt="Mujer con fondo verde"
              fill
              priority
              className="object-cover"
            />
          </div>

          {/* Right - Green forest/plants with text */}
          <div className="relative bg-[#0d5c4b]">
            <Image
              src="https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800&auto=format&fit=crop"
              alt="Bosque verde"
              fill
              className="object-cover opacity-60"
            />
            <div className="absolute inset-0 bg-[#0d5c4b]/70" />
            <div className="absolute inset-0 flex items-center justify-center p-8">
              <p className="text-white text-lg md:text-xl text-center leading-relaxed max-w-md">
                Nuestro <span className="font-bold">objetivo</span> es
                suministrar materias primas que no solo cumplan, si no que
                superen tus expectativas.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Compromiso section with search */}
      <div className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
            {/* Left - Compromiso */}
            <div className="flex items-start gap-4">
              <div className="flex gap-1.5 pt-1">
                <span className="w-3 h-3 rounded-full bg-[#0d5c4b]"></span>
                <span className="w-3 h-3 rounded-full bg-[#C4A853]"></span>
                <span className="w-3 h-3 rounded-full bg-[#4EB8B9]"></span>
              </div>
              <h3 className="text-xl md:text-2xl font-bold text-gray-800 uppercase leading-tight">
                NOS DESTACAMOS POR NUESTRO
                <br />
                COMPROMISO CON LA CALIDAD
                <br />Y LA INNOVACIÓN.
              </h3>
            </div>

            {/* Right - Search bar */}
            <div className="lg:text-right">
              <p className="text-gray-700 mb-4">
                Encuentra el{" "}
                <span className="font-bold">ingrediente de tu interés</span>,
                tan sólo digitando palabras como:
              </p>
              <div className="flex max-w-xl ml-auto">
                <input
                  type="text"
                  placeholder="Busca por: INCI Name, Función, Aplicación, Solubilidad, Origen, Fabricante..."
                  className="flex-1 px-4 py-3 border border-gray-300 rounded-l-md text-sm focus:outline-none focus:ring-2 focus:ring-[#0d5c4b]"
                />
                <button className="px-4 py-3 bg-[#0d5c4b] text-white hover:bg-[#064035] transition-colors">
                  <Search className="w-5 h-5" />
                </button>
                <button className="px-4 py-3 bg-[#0d5c4b] text-white hover:bg-[#064035] transition-colors border-l border-[#064035]">
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}