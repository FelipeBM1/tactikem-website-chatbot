"use client"

import Image from "next/image"
import Link from "next/link"

export default function Footer() {
  return (
    <footer className="bg-white">
      {/* Parte superior blanca */}
      <div className="border-t border-gray-200 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 text-center md:grid-cols-3">
            {/* Contacto */}
            <div>
              <h4 className="mb-4 text-base font-bold text-gray-900">
                Contacto
              </h4>

              <div className="space-y-1 text-sm leading-relaxed text-gray-900">
                <p>Calle 2 No 18-93,</p>
                <p>Parque industrial San Jorge Bodega 49</p>
                <p>Mosquera (Cundinamarca) – Colombia</p>
                <br />
                <p>Email: servicio.cliente@tactikem.com</p>
                <p>Teléfono: (+57) 601-8933212</p>
              </div>
            </div>

            {/* Acerca de TACTIKEM */}
            <div>
              <h4 className="mb-4 text-base font-bold text-gray-900">
                Acerca de TACTIKEM
              </h4>

              <nav className="space-y-1 text-sm">
                <Link
                  href="/#quienes-somos"
                  className="block text-gray-900 underline transition-colors hover:text-[#0d5c4b]"
                >
                  Sobre nosotros
                </Link>

                <Link
                  href="/nuestras-representadas"
                  className="block text-gray-900 underline transition-colors hover:text-[#0d5c4b]"
                >
                  Nuestras representadas
                </Link>

                <Link
                  href="/encuentra-tu-ingrediente"
                  className="block text-gray-900 underline transition-colors hover:text-[#0d5c4b]"
                >
                  Encuentra tu ingrediente
                </Link>

                <Link
                  href="/contactenos"
                  className="block text-gray-900 underline transition-colors hover:text-[#0d5c4b]"
                >
                  Contáctanos
                </Link>
              </nav>
            </div>

            {/* Horario */}
            <div>
              <h4 className="mb-4 text-base font-bold text-gray-900">
                Horario
              </h4>

              <div className="text-sm leading-relaxed text-gray-900">
                <p>Lunes a viernes</p>
                <p>de 7:00 a.m a 5:00 pm</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Parte inferior con imagen de fondo */}
      <div
        className="relative min-h-[260px] overflow-hidden bg-cover bg-center text-white"
        style={{
          backgroundImage: "url('/Home-principal/Footer-1.jpg')",
        }}
      >
        {/* Capa verde oscura */}
        <div className="absolute inset-0 bg-[#003f35]/70" />

        <div className="relative z-10 mx-auto flex min-h-[260px] max-w-7xl flex-col justify-between px-4 py-8 sm:px-6 lg:px-8">
          {/* Fila superior */}
          <div className="grid grid-cols-1 items-start md:grid-cols-3">
            <div className="hidden md:block" />

            {/* Síguenos */}
            <div className="flex items-center justify-center gap-5 md:justify-start">
              <span className="text-lg font-semibold text-white">
                Síguenos:
              </span>

              <a
                href="https://www.instagram.com/tactikemsas?igsh=anYxNzRvMGJhZmFm"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-white text-white transition-colors hover:bg-white hover:text-[#0d5c4b]"
                aria-label="Instagram Tactikem"
              >
                <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
              </a>

              <a
                href="https://www.linkedin.com/company/tactikem/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-white text-white transition-colors hover:bg-white hover:text-[#0d5c4b]"
                aria-label="LinkedIn Tactikem"
              >
                <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                </svg>
              </a>
            </div>

            {/* Logo footer */}
            <div className="mt-8 flex justify-center md:mt-0 md:justify-end">
              <Image
                src="/Home-principal/Logo-Footer.png"
                alt="Logo footer TACTIKEM"
                width={190}
                height={130}
                className="h-auto w-36 object-contain md:w-44"
              />
            </div>
          </div>

          {/* Copyright */}
          <div className="text-center text-xs font-semibold text-white">
            © Tactikem. Derechos reservados 2025 /{" "}
            <Link href="#" className="underline hover:text-white/80">
              Política de tratamiento de datos
            </Link>{" "}
            / Desarrollo por ITRO.
          </div>
        </div>
      </div>
    </footer>
  )
}