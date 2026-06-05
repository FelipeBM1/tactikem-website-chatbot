import type { Metadata } from "next"
import { Poppins } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import ChatbotRAG from "@/components/chatbot-rag"
import "./globals.css"

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-poppins",
})

export const metadata: Metadata = {
  title: "TACTIKEM - Nuestra táctica... tu química",
  description:
    "Empresa colombiana con más de 10 años de trayectoria en la comercialización de ingredientes para el sector cosmético, farmacéutico e industrial.",
  generator: "v0.app",
  icons: {
    icon: [
      {
        url: "/icon-light-32x32.png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/icon-dark-32x32.png",
        media: "(prefers-color-scheme: dark)",
      },
      {
        url: "/icon.svg",
        type: "image/svg+xml",
      },
    ],
    apple: "/apple-icon.png",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es" className="bg-white">
      <body className={`${poppins.variable} font-sans antialiased`}>
        {children}

        {/* Chatbot flotante */}
        <ChatbotRAG />

        {process.env.NODE_ENV === "production" && <Analytics />}
      </body>
    </html>
  )
}