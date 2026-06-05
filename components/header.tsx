"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { ChevronDown, Menu, X } from "lucide-react"

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isAboutOpen, setIsAboutOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10)
    }

    window.addEventListener("scroll", handleScroll)

    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const aboutSubMenu = [
    { label: "Quiénes somos", href: "/#quienes-somos" },
    { label: "Por qué elegirnos", href: "/#por-que-elegirnos" },
    { label: "Nuestros ingredientes", href: "/#nuestros-ingredientes" },
    { label: "Servicio técnico", href: "/#servicio-tecnico" },
  ]

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-white shadow-md" : "bg-white"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 md:gap-3">
            <Image
              src="/Home-principal/Logo.png"
              alt="Logo TACTIKEM"
              width={48}
              height={48}
              priority
              className="h-8 md:h-10 w-auto object-contain"
            />

            <span className="text-xl md:text-2xl font-semibold tracking-wide text-gray-800">
              TACTIKEM
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6 lg:gap-8">
            {/* Sobre nosotros with dropdown */}
            <div
              className="relative group"
              onMouseEnter={() => setIsAboutOpen(true)}
              onMouseLeave={() => setIsAboutOpen(false)}
            >
              <button className="flex items-center gap-1 px-4 py-2 rounded text-gray-700 hover:bg-[#0d5c4b] hover:text-white transition-colors">
                Sobre nosotros
                <ChevronDown
                  className={`w-4 h-4 transition-transform ${
                    isAboutOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {/* Dropdown Menu */}
              <div
                className={`absolute top-full left-0 w-56 bg-[#0d5c4b] rounded-b-md shadow-lg overflow-hidden transition-all duration-200 ${
                  isAboutOpen
                    ? "opacity-100 visible translate-y-0"
                    : "opacity-0 invisible -translate-y-2"
                }`}
              >
                <div className="py-2">
                  <div className="bg-[#0d5c4b] text-white px-4 py-2 font-medium">
                    Sobre nosotros
                  </div>

                  {aboutSubMenu.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="block px-4 py-2.5 text-white/90 hover:bg-[#064035] hover:text-white transition-colors text-sm"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <Link
              href="/nuestras-representadas"
              className="px-4 py-2 rounded text-gray-700 hover:bg-[#0d5c4b] hover:text-white transition-colors"
            >
              Nuestras representadas
            </Link>

            <Link
              href="/encuentra-tu-ingrediente"
              className="px-4 py-2 rounded text-gray-700 hover:bg-[#0d5c4b] hover:text-white transition-colors"
            >
              Encuentra tu ingrediente
            </Link>

            <Link
              href="/contactenos"
              className="px-4 py-2 rounded text-gray-700 hover:bg-[#0d5c4b] hover:text-white transition-colors"
            >
              Contáctenos
            </Link>
          </nav>

          {/* Social Icons - Desktop */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href="https://www.instagram.com/tactikemsas?igsh=anYxNzRvMGJhZmFm"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full border-2 border-gray-700 flex items-center justify-center text-gray-700 hover:border-[#0d5c4b] hover:text-[#0d5c4b] transition-colors"
              aria-label="Instagram Tactikem"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
              </svg>
            </a>

            <a
              href="https://www.linkedin.com/company/tactikem/"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full border-2 border-gray-700 flex items-center justify-center text-gray-700 hover:border-[#0d5c4b] hover:text-[#0d5c4b] transition-colors"
              aria-label="LinkedIn Tactikem"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
              </svg>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 text-gray-700"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label={isMenuOpen ? "Cerrar menú" : "Abrir menú"}
          >
            {isMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t bg-white">
            <nav className="flex flex-col gap-2">
              {/* Sobre nosotros accordion */}
              <div>
                <button
                  onClick={() => setIsAboutOpen(!isAboutOpen)}
                  className="flex items-center justify-between w-full px-4 py-3 text-gray-700 hover:bg-[#0d5c4b] hover:text-white rounded-md transition-colors"
                >
                  Sobre nosotros
                  <ChevronDown
                    className={`w-4 h-4 transition-transform ${
                      isAboutOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {isAboutOpen && (
                  <div className="pl-4 bg-gray-50 rounded-md mx-2">
                    {aboutSubMenu.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        className="block px-4 py-2.5 text-gray-600 hover:text-[#0d5c4b] text-sm"
                        onClick={() => setIsMenuOpen(false)}
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <Link
                href="/nuestras-representadas"
                className="px-4 py-3 text-gray-700 hover:bg-[#0d5c4b] hover:text-white rounded-md transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                Nuestras representadas
              </Link>

              <Link
                href="/encuentra-tu-ingrediente"
                className="px-4 py-3 text-gray-700 hover:bg-[#0d5c4b] hover:text-white rounded-md transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                Encuentra tu ingrediente
              </Link>

              <Link
                href="/contactenos"
                className="px-4 py-3 text-gray-700 hover:bg-[#0d5c4b] hover:text-white rounded-md transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                Contáctenos
              </Link>

              {/* Social icons mobile */}
              <div className="flex items-center gap-3 px-4 pt-4 border-t mt-2">
                <a
                  href="https://www.instagram.com/tactikemsas?igsh=anYxNzRvMGJhZmFm"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-full border-2 border-gray-600 flex items-center justify-center text-gray-600 hover:border-[#0d5c4b] hover:text-[#0d5c4b] transition-colors"
                  aria-label="Instagram Tactikem"
                >
                  <svg
                    className="w-4 h-4"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                  </svg>
                </a>

                <a
                  href="https://www.linkedin.com/company/tactikem/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-full border-2 border-gray-600 flex items-center justify-center text-gray-600 hover:border-[#0d5c4b] hover:text-[#0d5c4b] transition-colors"
                  aria-label="LinkedIn Tactikem"
                >
                  <svg
                    className="w-4 h-4"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                  </svg>
                </a>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}