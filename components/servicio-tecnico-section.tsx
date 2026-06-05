"use client"

import Image from "next/image"
import Link from "next/link"
import { ChevronLeft, ChevronRight, Play } from "lucide-react"
import { useState } from "react"

export default function ServicioTecnicoSection() {
  const [currentBrandIndex, setCurrentBrandIndex] = useState(0)

  const services = [
    {
      image: "/Home-principal/Servicio_Tecnico_2.png",
      title: "Acompañamos tu experiencia en el",
      highlight: "diseño y formulación,",
      description:
        "de productos, en parámetros de calidad, funcionalidad y aspectos regulatorios.",
    },
    {
      image: "/Home-principal/Servicio_Tecnico_1.png",
      title: "Nuestra experiencia nos permite ofrecer soluciones",
      highlight: "personalizadas y ajustadas",
      description: "a las exigencias específicas de cada industria.",
    },
    {
      image: "/Home-principal/Servicio_Tecnico_3.png",
      title: "Garantizando el cumplimiento de elevados estándares",
      highlight: "de calidad y seguridad,",
      description:
        "que con lleven al posicionamiento exitoso de tus productos en el mercado.",
    },
  ]

  const brandPages = [
    [
      {
        name: "Marca 1",
        image: "/Home-principal/Marca-1.png",
      },
      {
        name: "Marca 2",
        image: "/Home-principal/Marca-2.png",
      },
      {
        name: "Marca 3",
        image: "/Home-principal/Marca-3.png",
      },
      {
        name: "Marca 4",
        image: "/Home-principal/Marca-4.png",
      },
    ],
    [
      {
        name: "Marca 5",
        image: "/Home-principal/Marca-5.png",
      },
      {
        name: "Marca 6",
        image: "/Home-principal/Marca-6.png",
      },
      {
        name: "Marca 7",
        image: "/Home-principal/Marca-7.png",
      },
    ],
  ]

  const prevBrand = () => {
    setCurrentBrandIndex((prev) =>
      prev === 0 ? brandPages.length - 1 : prev - 1
    )
  }

  const nextBrand = () => {
    setCurrentBrandIndex((prev) =>
      prev === brandPages.length - 1 ? 0 : prev + 1
    )
  }

  return (
    <section id="servicio-tecnico" className="bg-white py-16">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <h2 className="mb-12 text-center text-3xl font-semibold text-gray-800 md:text-4xl">
          Servicio técnico especializado
        </h2>

        {/* Service items */}
        <div className="space-y-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="relative flex min-h-[96px] items-center overflow-visible bg-gray-50"
            >
              {/* Circular image */}
              <div className="relative z-10 -ml-2 mr-6 h-24 w-24 flex-shrink-0 overflow-hidden rounded-full md:h-28 md:w-28">
                <Image
                  src={service.image}
                  alt={`Servicio técnico ${index + 1}`}
                  fill
                  sizes="112px"
                  className="object-cover"
                />
              </div>

              {/* Text content */}
              <div className="flex-1 py-5 pr-6 text-center">
                <p className="text-sm leading-relaxed text-gray-700 md:text-base">
                  <span className="font-semibold">{service.title}</span>
                  <br />
                  <span className="font-bold">{service.highlight}</span>
                  <br />
                  {service.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Nuestras representadas mini carousel */}
        <div className="mt-16">
          <h3 className="mb-10 text-center text-2xl font-semibold text-gray-900 md:text-3xl">
            Nuestras representadas
          </h3>

          <div className="relative mx-auto max-w-5xl">
            {/* Flecha izquierda */}
            <button
              onClick={prevBrand}
              className="absolute left-0 top-1/2 z-10 flex h-8 w-8 -translate-x-2 -translate-y-1/2 items-center justify-center bg-[#0d5c4b] text-white transition-colors hover:bg-[#064035] md:-translate-x-8"
              aria-label="Marca anterior"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>

            {/* Logos */}
            <div className="mx-auto flex min-h-[100px] items-center justify-center gap-8 px-10 md:gap-14 md:px-16">
              {brandPages[currentBrandIndex].map((brand) => (
                <div
                  key={brand.name}
                  className="relative flex h-20 w-32 items-center justify-center md:h-24 md:w-44"
                >
                  <Image
                    src={brand.image}
                    alt={brand.name}
                    fill
                    sizes="180px"
                    className="object-contain"
                  />
                </div>
              ))}
            </div>

            {/* Flecha derecha */}
            <button
              onClick={nextBrand}
              className="absolute right-0 top-1/2 z-10 flex h-8 w-8 -translate-y-1/2 translate-x-2 items-center justify-center bg-[#0d5c4b] text-white transition-colors hover:bg-[#064035] md:translate-x-8"
              aria-label="Siguiente marca"
            >
              <ChevronRight className="h-6 w-6" />
            </button>
          </div>

          {/* Ver más button */}
          <div className="mt-8 text-center">
            <Link
              href="/nuestras-representadas"
              className="inline-block border border-gray-400 px-10 py-2 text-sm text-gray-700 transition-colors hover:border-[#0d5c4b] hover:bg-[#0d5c4b] hover:text-white"
            >
              Ver más
            </Link>
          </div>
        </div>

        {/* Video historia de la belleza */}
        <div className="mt-12 grid items-center gap-8 md:grid-cols-2">
          {/* Texto */}
          <div className="text-center">
            <p className="mx-auto max-w-sm text-base leading-relaxed text-gray-800 md:text-lg">
              Conoce más sobre{" "}
              <span className="font-bold">la historia de la belleza</span> y{" "}
              <span className="font-bold">nuestro propósito</span> al ser parte
              de ella:
            </p>
          </div>

          {/* Miniatura del video */}
          <a
            href="https://youtu.be/AtiRPvpLJRA?si=_H4oB8oCX2qOobYp"
            target="_blank"
            rel="noopener noreferrer"
            className="group relative mx-auto block w-full max-w-[420px] overflow-hidden rounded-sm"
            aria-label="Ver video de TACTIKEM en YouTube"
          >
            <div className="relative aspect-video w-full">
              <Image
                src="/Home-principal/Miniatura_Video_Full.png"
                alt="Miniatura video TACTIKEM"
                fill
                sizes="420px"
                className="object-cover transition-transform duration-300 group-hover:scale-105"
              />

              {/* Botón play */}
              <div className="absolute left-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-[#0d5c4b] text-white shadow-md transition-colors group-hover:bg-[#064035]">
                <Play className="ml-0.5 h-5 w-5 fill-white" />
              </div>
            </div>
          </a>
        </div>
      </div>
    </section>
  )
}