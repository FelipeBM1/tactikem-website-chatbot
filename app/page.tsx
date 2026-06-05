import Header from "@/components/header";
import HeroSection from "@/components/hero-section";
import QuienesSomosSection from "@/components/quienes-somos-section";
import PorQueElegirnosSection from "@/components/por-que-elegirnos-section";
import NuestrosIngredientesSection from "@/components/nuestros-ingredientes-section";
import ServicioTecnicoSection from "@/components/servicio-tecnico-section";
import Footer from "@/components/footer";
import WhatsAppButton, { ScrollToTopButton } from "@/components/whatsapp-button";

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Header />
      <HeroSection />
      <QuienesSomosSection />
      <PorQueElegirnosSection />
      <NuestrosIngredientesSection />
      <ServicioTecnicoSection />
      <Footer />
      <WhatsAppButton />
      <ScrollToTopButton />
    </main>
  );
}
