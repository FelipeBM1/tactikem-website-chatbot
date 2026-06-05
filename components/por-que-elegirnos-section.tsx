"use client"

import Image from "next/image"

export default function PorQueElegirnosSection() {
  const reasons = [
    {
      title: "Innovación & Tendencia",
      description:
        "Impulsamos tus proyectos con materias primas avanzadas y asesoría técnica especializada, alineadas con las últimas tendencias del mercado y la innovación en formulación.",
      image: "/Home-principal/Verde.jpg",
      textColor: "text-white",
    },
    {
      title: "Servicio",
      description:
        "Posicionamos a nuestros clientes en el centro de cada acción, brindamos atención personalizada y soluciones diseñadas a la medida de sus necesidades.",
      image: "/Home-principal/Azul.jpg",
      textColor: "text-white",
    },
    {
      title: "Calidad",
      description:
        "Estamos comprometidos con la excelencia, ofrecemos productos y servicios de alta calidad que cumplen con los estándares más exigentes del mercado.",
      image: "/Home-principal/Blanco.jpg",
      textColor: "text-gray-900",
    },
  ]

  return (
    <section id="por-que-elegirnos" className="bg-[#f5f5f5] py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <h2 className="mb-12 text-center text-3xl font-light text-gray-800 md:text-4xl">
          ¿Por qué elegir <span className="font-bold">TACTIKEM</span>?
        </h2>

        <div className="grid gap-10 md:grid-cols-3 md:gap-14">
          {reasons.map((reason, index) => (
            <div
              key={index}
              className="relative mx-auto h-[460px] w-full max-w-[260px] overflow-hidden"
            >
              {/* Imagen completa de fondo */}
              <Image
                src={reason.image}
                alt={reason.title}
                fill
                priority
                className="object-cover"
              />

              {/* Texto dentro de la parte inferior de cada imagen */}
              <div className="absolute bottom-0 left-0 right-0 flex h-[42%] flex-col justify-center px-5">
                <h3
                  className={`mb-4 text-lg font-bold leading-tight ${reason.textColor}`}
                >
                  {reason.title}
                </h3>

                <p
                  className={`text-[13px] font-medium leading-[1.45] ${reason.textColor}`}
                >
                  {reason.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}