"use client";

import { useState } from "react";
import { ExternalLink } from "lucide-react";
import Header from "@/components/header";
import Footer from "@/components/footer";
import WhatsAppButton, { ScrollToTopButton } from "@/components/whatsapp-button";

export default function ContactenosPage() {
  const [formData, setFormData] = useState({
    nombre: "",
    celular: "",
    email: "",
    asunto: "",
    mensaje: "",
    archivo: null as File | null,
    aceptaPolitica: false,
  });

  const mapsUrl =
    "https://www.google.com/maps/place/TACTIKEM+SAS/@4.714307,-74.242463,14z/data=!4m10!1m2!2m1!1stactikem!3m6!1s0x8e3f7821e7c71d5f:0xc73edf223a2323d8!8m2!3d4.7139036!4d-74.2435354!15sCgh0YWN0aWtlbZIBEGNvcnBvcmF0ZV9vZmZpY2XgAQA!16s%2Fg%2F11dfr1hv1n?hl=es-US&entry=ttu&g_ep=EgoyMDI2MDUyMC4wIKXMDSoASAFQAw%3D%3D";

  const mapEmbedUrl =
    "https://www.google.com/maps?q=TACTIKEM%20SAS%204.7139036,-74.2435354&z=16&output=embed";

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFormData((prev) => ({ ...prev, archivo: e.target.files![0] }));
    }
  };

  return (
    <main className="min-h-screen bg-white">
      <Header />

      <section className="pt-28 pb-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-12">
            <p className="text-gray-700 text-lg">
              Estamos aquí para ayudarte.
            </p>
            <p className="text-gray-600">
              Envíanos un mensaje y nos pondremos en contacto contigo lo antes
              posible.
            </p>
          </div>

          {/* Contact Content */}
          <div className="grid lg:grid-cols-2 gap-8">
            {/* Left Column - Contact Info */}
            <div className="bg-white border border-gray-200 rounded-lg p-8">
              <h3 className="text-xl font-semibold text-gray-800 mb-6">
                Información de contacto
              </h3>

              <div className="space-y-4 text-sm">
                <div>
                  <p className="text-gray-800">
                    <span className="font-semibold">Dirección:</span> Calle 2
                    No 18-93,
                  </p>
                  <p className="text-gray-600 ml-[72px]">
                    Parque industrial San Jorge Bodega 49
                  </p>
                  <p className="text-gray-600 ml-[72px]">
                    Mosquera (Cundinamarca) – Colombia
                  </p>
                </div>

                <p className="text-gray-800">
                  <span className="font-semibold">Teléfono:</span> (+57)
                  601-8933212
                </p>

                <p className="text-gray-800">
                  <span className="font-semibold">Email:</span>{" "}
                  servicio.cliente@tactikem.com
                </p>

                <p className="text-gray-800">
                  <span className="font-semibold">Horario:</span> Lunes a
                  viernes de 7:00 a.m. a 5:00 p.m.
                </p>
              </div>

              {/* Map */}
              <div className="mt-6">
                <a
                  href={mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[#0d5c4b] hover:underline text-sm mb-3"
                >
                  Abrir en Maps <ExternalLink className="w-4 h-4" />
                </a>

                <div className="rounded-lg overflow-hidden border border-gray-200">
                  <iframe
                    src={mapEmbedUrl}
                    width="100%"
                    height="250"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Ubicación TACTIKEM SAS"
                  />
                </div>
              </div>
            </div>

            {/* Right Column - Contact Form */}
            <div className="bg-white border border-gray-200 rounded-lg p-8">
              <h3 className="text-xl font-semibold text-gray-800 mb-6">
                Escríbenos
              </h3>

              <form onSubmit={handleSubmit} className="space-y-4">
                <input
                  type="text"
                  name="nombre"
                  placeholder="Nombre*"
                  required
                  value={formData.nombre}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 bg-gray-100 border-0 rounded focus:outline-none focus:ring-2 focus:ring-[#0d5c4b] text-sm"
                />

                <input
                  type="tel"
                  name="celular"
                  placeholder="Celular*"
                  required
                  value={formData.celular}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 bg-gray-100 border-0 rounded focus:outline-none focus:ring-2 focus:ring-[#0d5c4b] text-sm"
                />

                <input
                  type="email"
                  name="email"
                  placeholder="E-mail*"
                  required
                  value={formData.email}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 bg-gray-100 border-0 rounded focus:outline-none focus:ring-2 focus:ring-[#0d5c4b] text-sm"
                />

                <input
                  type="text"
                  name="asunto"
                  placeholder="Asunto"
                  value={formData.asunto}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 bg-gray-100 border-0 rounded focus:outline-none focus:ring-2 focus:ring-[#0d5c4b] text-sm"
                />

                <textarea
                  name="mensaje"
                  placeholder="Mensaje*"
                  required
                  rows={4}
                  value={formData.mensaje}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 bg-gray-100 border-0 rounded focus:outline-none focus:ring-2 focus:ring-[#0d5c4b] resize-none text-sm"
                />

                <div className="flex items-center gap-4">
                  <label className="px-4 py-2 bg-white border border-gray-300 rounded cursor-pointer hover:bg-gray-50 text-sm text-gray-600 transition-colors">
                    Seleccionar archivo
                    <input
                      type="file"
                      className="hidden"
                      onChange={handleFileChange}
                    />
                  </label>

                  <span className="text-sm text-gray-500 truncate">
                    {formData.archivo
                      ? formData.archivo.name
                      : "Sin archivos seleccionados"}
                  </span>
                </div>

                <div className="flex items-start gap-3">
                  <input
                    type="checkbox"
                    id="politica"
                    checked={formData.aceptaPolitica}
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        aceptaPolitica: e.target.checked,
                      }))
                    }
                    className="mt-1 w-4 h-4 text-[#0d5c4b] border-gray-300 rounded focus:ring-[#0d5c4b]"
                  />

                  <label htmlFor="politica" className="text-sm text-gray-600">
                    <a
                      href="#"
                      className="text-[#0d5c4b] underline hover:text-[#064035]"
                    >
                      He leído y acepto la Política de tratamiento de datos *
                    </a>
                  </label>
                </div>

                <div className="flex justify-end pt-4">
                  <button
                    type="submit"
                    className="px-8 py-3 bg-[#0d5c4b] text-white rounded hover:bg-[#064035] transition-colors font-medium"
                  >
                    Enviar mensaje
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>

      <Footer />
      <WhatsAppButton />
      <ScrollToTopButton />
    </main>
  );
}