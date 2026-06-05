"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { ChevronLeft, ChevronRight } from "lucide-react"

export default function NuestrosIngredientesSection() {
  const [currentIndex, setCurrentIndex] = useState(0)

  const slides = [
    {
      image: "/Home-principal/Nuestros-1.webp",
      alt: "Ingredientes TACTIKEM grupo 1",
    },
    {
      image: "/Home-principal/Nuestros-2.webp",
      alt: "Ingredientes TACTIKEM grupo 2",
    },
  ]

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? slides.length - 1 : prev - 1))
  }

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev === slides.length - 1 ? 0 : prev + 1))
  }

  const currentSlide = slides[currentIndex]

  return (
    <section id="nuestros-ingredientes" className="bg-white py-14">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <h2 className="mb-8 text-center text-2xl font-semibold text-gray-900 md:text-3xl">
          Nuestros ingredientes
        </h2>

        {/* Carrusel */}
        <div className="relative mx-auto max-w-5xl">
          {/* Flecha izquierda */}
          <button
            onClick={prevSlide}
            className="absolute left-0 top-1/2 z-10 flex h-8 w-8 -translate-x-7 -translate-y-1/2 items-center justify-center bg-[#0d5c4b] text-white transition-colors hover:bg-[#064035]"
            aria-label="Imagen anterior"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>

          {/* Imagen completa */}
          <div className="relative mx-auto aspect-[4/1] w-full overflow-hidden">
            <Image
              src={currentSlide.image}
              alt={currentSlide.alt}
              fill
              priority
              className="object-contain"
            />
          </div>

          {/* Flecha derecha */}
          <button
            onClick={nextSlide}
            className="absolute right-0 top-1/2 z-10 flex h-8 w-8 translate-x-7 -translate-y-1/2 items-center justify-center bg-[#0d5c4b] text-white transition-colors hover:bg-[#064035]"
            aria-label="Siguiente imagen"
          >
            <ChevronRight className="h-6 w-6" />
          </button>
        </div>

        {/* Botón Ver más */}
        <div className="mt-8 text-center">
          <Link
            href="/encuentra-tu-ingrediente"
            className="inline-block border border-[#0d5c4b] px-12 py-2 text-sm text-gray-800 transition-colors hover:bg-[#0d5c4b] hover:text-white"
          >
            Ver más
          </Link>
        </div>

        {/* Texto certificaciones */}
        <p className="mx-auto mt-10 max-w-3xl text-center leading-relaxed text-gray-600">
          Nuestros productos cuentan con certificaciones de calidad, no son
          testeados en animales, son respetuosos con el medio ambiente y libres
          de crueldad.
        </p>
      </div>
    </section>
  )
}