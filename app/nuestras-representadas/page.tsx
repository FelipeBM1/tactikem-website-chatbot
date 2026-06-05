"use client"

import { useState, type ReactNode } from "react"
import Image from "next/image"
import { ChevronLeft, ChevronRight, ChevronDown } from "lucide-react"
import Header from "@/components/header"
import Footer from "@/components/footer"
import WhatsAppButton, { ScrollToTopButton } from "@/components/whatsapp-button"

type PortfolioItem = {
  name: string
  image: string
  logo: string
  location: string
  catalogPdf: string
  providerImage: string
  description: ReactNode
}

const heroSlides = [
  {
    image: "/Nuestras-representadas/Slider-1.jpg",
    alt: "Representada TACTIKEM Slider 1",
  },
  {
    image: "/Nuestras-representadas/Slider-2.png",
    alt: "Representada TACTIKEM Slider 2",
  },
  {
    image: "/Nuestras-representadas/Slider-3.png",
    alt: "Representada TACTIKEM Slider 3",
  },
  {
    image: "/Nuestras-representadas/Slider-4.png",
    alt: "Representada TACTIKEM Slider 4",
  },
  {
    image: "/Nuestras-representadas/Slider-5.png",
    alt: "Representada TACTIKEM Slider 5",
  },
  {
    image: "/Nuestras-representadas/Slider-6.png",
    alt: "Representada TACTIKEM Slider 6",
  },
  {
    image: "/Nuestras-representadas/Slider-7.png",
    alt: "Representada TACTIKEM Slider 7",
  },
  {
    image: "/Nuestras-representadas/Slider-8.png",
    alt: "Representada TACTIKEM Slider 8",
  },
  {
    image: "/Nuestras-representadas/Slider-9.png",
    alt: "Representada TACTIKEM Slider 9",
  },
]

const cosmeticItems: PortfolioItem[] = [
  {
    name: "CODIF Technologie Naturelle",
    image: "/Nuestras-representadas/Catalogo1.webp",
    logo: "/Home-principal/Marca-1.png",
    location: "Saint-Malo, Francia",
    catalogPdf:
      "/Nuestras-representadas/pdfs/1.-BROCHURE-GENERALE-CODIF-SP-20250318.pdf",
    providerImage: "/Nuestras-representadas/Provedor-1.jpg",
    description: (
      <>
        Laboratorio especializado en el desarrollo de ingredientes activos únicos
        de origen marino, <strong>vegetal y biotecnológico</strong> para la
        industria cosmética, mediante un enfoque de abastecimiento razonado y
        razonable, sin ejercer presión directa sobre el medio ambiente. En su
        centro de innovación emplean procesos de extracción de alta tecnología
        como biotecnología azul y fluidos supercríticos. BIOTH-ECOLOGY.
      </>
    ),
  },
  {
    name: "INDYK Oils",
    image: "/Nuestras-representadas/Catalogo2.webp",
    logo: "/Home-principal/Marca-2.png",
    location: "Barcelona, España",
    catalogPdf:
      "/Nuestras-representadas/pdfs/3.-Flyer-INDYK-OILS-20250609.pdf",
    providerImage: "/Nuestras-representadas/Provedor-2.jpg",
    description: (
      <>
        Empresa fundada en 1980, especializada en la producción y suministro de{" "}
        <strong>
          aceites y mantequillas vegetales de alta calidad, elaborados con los
          mejores ingredientes de la naturaleza.
        </strong>{" "}
        Han logrado posicionarse en el sector cosmético, como un proveedor
        confiable de ingredientes naturales que aportan beneficios esenciales a
        productos de cuidado personal para la piel y el cabello.
      </>
    ),
  },
  {
    name: "KOEL Colours Private Limited",
    image: "/Nuestras-representadas/Catalogo3.webp",
    logo: "/Home-principal/Marca-3.png",
    location: "India",
    catalogPdf:
      "/Nuestras-representadas/pdfs/4.-KOEL-COLOURS-COMPLETE-BROCHURE-20250624.pdf",
    providerImage: "/Nuestras-representadas/Provedor-3.jpg",
    description: (
      <>
        Empresa fundada en 1992, líder en la fabricación de{" "}
        <strong>pigmentos y colorantes de alta pureza</strong>, con una fuerte
        presencia en la industria cosmética. Sus productos están diseñados para
        cumplir con los estándares internacionales de seguridad y calidad,
        ofreciendo soluciones innovadoras para maquillaje, cuidado de la piel y
        productos de higiene personal.
      </>
    ),
  },
  {
    name: "Vanshi Chemicals Pvt. Ltd.",
    image: "/Nuestras-representadas/Catalogo4.webp",
    logo: "/Home-principal/Marca-4.png",
    location: "India",
    catalogPdf:
      "/Nuestras-representadas/pdfs/5.-VANSHI-BROCHURE-20241031.pdf",
    providerImage: "/Nuestras-representadas/Provedor-4.jpg",
    description: (
      <>
        Empresa india fundada en 2006, especializada en la fabricación de una
        amplia gama de productos químicos, incluyendo{" "}
        <strong>
          tintes básicos, químicos cosméticos, tintes para el cabello y productos
          químicos especializados.
        </strong>
      </>
    ),
  },
  {
    name: "Jiangsu Xinyu Bio-Tech Co.",
    image: "/Nuestras-representadas/Catalogo5.webp",
    logo: "/Home-principal/Marca-5.png",
    location: "China",
    catalogPdf: "/Nuestras-representadas/pdfs/6.-CATALOGO-XINY.pdf",
    providerImage: "/Nuestras-representadas/Provedor-5.jpg",
    description: (
      <>
        Empresa fundada en 1993, especializada en la producción de{" "}
        <strong>colorantes para tintes capilares.</strong> La serie Xinycolor
        consta de intermediarios y acopladores permitiendo a los formuladores
        desarrollar una <strong>amplia gama de tonos personalizados.</strong>
      </>
    ),
  },
  {
    name: "EG Active Cosmetic",
    image: "/Nuestras-representadas/Catalogo6.webp",
    logo: "/Home-principal/Marca-6.png",
    location: "España",
    catalogPdf: "/Nuestras-representadas/pdfs/7.-EG.pdf",
    providerImage: "/Nuestras-representadas/Provedor-6.jpg",
    description: (
      <>
        Especialistas en la creación y desarrollo de{" "}
        <strong>
          ingredientes cosméticos de elevada pureza y última generación,
          procedentes del olivo:
        </strong>{" "}
        línea Olive Active. Productos innovadores, sostenibles y que respetan el
        medio ambiente, gracias a su tecnología verde. Fabricación y actividad
        patentada. Eficacia probada en numerosos estudios.
      </>
    ),
  },
  {
    name: "Yuking Technologies Co.",
    image: "/Nuestras-representadas/Catalogo7.webp",
    logo: "/Home-principal/Marca-7.png",
    location: "China",
    catalogPdf:
      "/Nuestras-representadas/pdfs/9.-YUKING-BROCHURE-actualizado-20150519.pdf",
    providerImage: "/Nuestras-representadas/Provedor-7.jpg",
    description: (
      <>
        Empresa fundada en 1998, especializada en la investigación, desarrollo y
        producción de ingredientes solubles en agua, el sector cosmético, como{" "}
        <strong>
          polímeros que actúan como agentes filmógenos, espesantes y
          estabilizadores
        </strong>{" "}
        en diversas formulaciones, mejorando la textura y eficacia de productos
        como cremas, lociones y geles para el{" "}
        <strong>cuidado personal y aplicaciones veterinarias.</strong>
      </>
    ),
  },
]

const pharmaceuticalItems: PortfolioItem[] = [
  {
    name: "Yuking Technologies Co.",
    image: "/Nuestras-representadas/Catalogo8.webp",
    logo: "/Home-principal/Marca-7.png",
    location: "China",
    catalogPdf:
      "/Nuestras-representadas/pdfs/9.-YUKING-BROCHURE-actualizado-20150519.pdf",
    providerImage: "/Nuestras-representadas/Provedor-8.jpg",
    description: (
      <>
        Empresa fundada en 1998, especializada en la investigación, desarrollo y
        producción de ingredientes solubles en agua, el sector cosmético, como{" "}
        <strong>
          polímeros que actúan como agentes filmógenos, espesantes y
          estabilizadores
        </strong>{" "}
        en diversas formulaciones, mejorando la textura y eficacia de productos
        como cremas, lociones y geles para el{" "}
        <strong>cuidado personal y aplicaciones veterinarias.</strong>
      </>
    ),
  },
]

export default function NuestrasRepresentadasPage() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [activeTab, setActiveTab] = useState<"cosmetica" | "farmaceutica">(
    "cosmetica"
  )
  const [selectedItem, setSelectedItem] = useState<PortfolioItem | null>(null)

  const currentPortfolioItems =
    activeTab === "cosmetica" ? cosmeticItems : pharmaceuticalItems

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev === heroSlides.length - 1 ? 0 : prev + 1))
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev === 0 ? heroSlides.length - 1 : prev - 1))
  }

  const scrollToPortfolio = () => {
    const section = document.getElementById("portafolio")
    section?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <main className="min-h-screen bg-white">
      <Header />

      {/* Hero Section - Slider de representadas */}
      <section className="relative bg-white pt-20">
        <div className="relative mx-auto flex h-[520px] w-full max-w-[1920px] items-center justify-center overflow-hidden bg-white md:h-[620px]">
          <Image
            src={heroSlides[currentSlide].image}
            alt={heroSlides[currentSlide].alt}
            fill
            priority
            className="object-contain"
          />

          <button
            onClick={prevSlide}
            className="absolute left-4 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center bg-[#0d5c4b] text-white transition-colors hover:bg-[#064035] md:left-8"
            aria-label="Imagen anterior"
          >
            <ChevronLeft className="h-7 w-7" />
          </button>

          <button
            onClick={nextSlide}
            className="absolute right-4 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center bg-[#0d5c4b] text-white transition-colors hover:bg-[#064035] md:right-8"
            aria-label="Siguiente imagen"
          >
            <ChevronRight className="h-7 w-7" />
          </button>

          <div className="absolute bottom-6 left-1/2 z-20 flex -translate-x-1/2 gap-2">
            {heroSlides.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`h-2 rounded-full transition-all ${
                  currentSlide === index
                    ? "w-8 bg-[#0d5c4b]"
                    : "w-2 bg-gray-300"
                }`}
                aria-label={`Ir a la imagen ${index + 1}`}
              />
            ))}
          </div>
        </div>

        <div className="bg-white py-8 text-center">
          <p className="mx-auto max-w-2xl px-4 text-lg text-gray-600">
            Trabajamos con las mejores empresas del sector, para ofrecerte
            productos de calidad.
          </p>

          <button
            onClick={scrollToPortfolio}
            className="mt-4 text-gray-400 transition-colors hover:text-[#0d5c4b]"
            aria-label="Bajar al portafolio"
          >
            <ChevronDown className="mx-auto h-8 w-8 animate-bounce" />
          </button>
        </div>
      </section>

      {/* Portfolio Section */}
      <section id="portafolio" className="bg-[#f5f5f0] py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <h2 className="mb-8 text-center text-3xl font-semibold text-gray-800">
            Conoce nuestro portafolio
          </h2>

          {/* Botones de categoría */}
          <div className="mb-6 flex justify-center gap-6">
            <button
              onClick={() => setActiveTab("cosmetica")}
              className={`min-w-[180px] rounded-full px-10 py-3 text-sm font-bold transition-colors ${
                activeTab === "cosmetica"
                  ? "bg-[#0d5c4b] text-white"
                  : "bg-white text-gray-700 hover:bg-[#0d5c4b] hover:text-white"
              }`}
            >
              Cosmética
            </button>

            <button
              onClick={() => setActiveTab("farmaceutica")}
              className={`min-w-[180px] rounded-full px-10 py-3 text-sm font-bold transition-colors ${
                activeTab === "farmaceutica"
                  ? "bg-[#0d5c4b] text-white"
                  : "bg-white text-gray-700 hover:bg-[#0d5c4b] hover:text-white"
              }`}
            >
              Farmacéutica
            </button>
          </div>

          <div className="mb-12 h-px w-full bg-[#0d5c4b]" />

          {/* Catálogo */}
          <div
            className={
              activeTab === "farmaceutica"
                ? "flex justify-center"
                : "grid grid-cols-1 gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3"
            }
          >
            {currentPortfolioItems.map((item, index) => (
              <div
                key={`${activeTab}-${item.name}`}
                className={`flex w-full max-w-[230px] flex-col items-center ${
                  activeTab === "cosmetica" && index === 6
                    ? "sm:col-span-2 sm:justify-self-center lg:col-span-1 lg:col-start-2"
                    : activeTab === "cosmetica"
                    ? "justify-self-center"
                    : ""
                }`}
              >
                <h3 className="mb-3 flex min-h-[36px] items-center text-center text-sm font-semibold text-gray-900">
                  {item.name}
                </h3>

                <div className="relative aspect-[893/1290] w-full overflow-hidden bg-white shadow-sm">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    sizes="230px"
                    className="object-cover"
                  />
                </div>

                <button
                  onClick={() => setSelectedItem(item)}
                  className="mt-5 bg-[#0d5c4b] px-8 py-2 text-sm font-semibold text-white shadow-md transition-colors hover:bg-[#064035]"
                >
                  Ver más
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Modal emergente */}
      {selectedItem && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/45 px-4 py-8"
          onClick={() => setSelectedItem(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-6xl overflow-y-auto rounded bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Botón cerrar */}
            <button
              onClick={() => setSelectedItem(null)}
              className="absolute right-5 top-3 z-20 flex h-8 w-8 items-center justify-center rounded-sm bg-[#0d5c4b] text-xl font-bold text-white transition-colors hover:bg-[#064035]"
              aria-label="Cerrar ventana"
            >
              ×
            </button>

            {/* Línea superior */}
            <div className="h-12 border-b border-gray-200" />

            {/* Contenido superior */}
            <div className="px-6 pb-8 pt-8 text-center md:px-10">
              <div className="mx-auto mb-5 flex h-20 w-full max-w-[260px] items-center justify-center">
                <Image
                  src={selectedItem.logo}
                  alt={selectedItem.name}
                  width={260}
                  height={90}
                  className="h-full w-full object-contain"
                />
              </div>

              <h3 className="mb-3 text-xl text-gray-900">
                Casa Matriz:{" "}
                <span className="font-bold">{selectedItem.location}</span>
              </h3>

              <p className="mx-auto max-w-5xl text-base leading-relaxed text-gray-900">
                {selectedItem.description}
              </p>
            </div>

            {/* Bloque inferior catálogo */}
            <div className="mx-4 mb-6 bg-[#eef2f0] px-6 py-8 md:mx-8 md:px-10">
              <div className="grid items-center gap-8 md:grid-cols-2">
                {/* Enlace clickable */}
                <div className="flex justify-center">
                  <a
                    href={selectedItem.catalogPdf}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xl text-gray-900 underline transition-colors hover:text-[#0d5c4b]"
                  >
                    Catálogo de productos &gt;&gt;
                  </a>
                </div>

                {/* Imagen correspondiente al proveedor */}
                <div className="flex justify-center">
                  <div className="relative aspect-[760/1040] w-full max-w-[220px] overflow-hidden border border-gray-300 bg-white">
                    <Image
                      src={selectedItem.providerImage}
                      alt={`Proveedor ${selectedItem.name}`}
                      fill
                      sizes="220px"
                      className="object-cover"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <Footer />
      <WhatsAppButton />
      <ScrollToTopButton />
    </main>
  )
}