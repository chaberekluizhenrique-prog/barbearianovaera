import type { Metadata } from "next"
import { Inter } from 'next/font/google'
import "./globals.css"
import { Button } from "@/components/ui/button"
import { Scissors, Phone } from 'lucide-react'
import Link from "next/link"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Barbearia Nova Era - Rio Negrinho, SC",
  description: "Tradição e modernidade em cada corte. Barbearia Nova Era em Rio Negrinho, SC.",
    generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const whatsappNumber = "5541988292926"
  const whatsappMessage = "Olá! Gostaria de agendar um horário na Barbearia Nova Era."
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`

  return (
    <html lang="pt-BR">
      <body className={`${inter.className} bg-black text-white`}>
        {/* Header */}
        <header className="bg-gray-900 border-b border-gray-800 sticky top-0 z-50">
          <div className="container mx-auto px-4 py-4">
            <div className="flex items-center justify-between">
              <Link href="/" className="flex items-center space-x-2 hover:opacity-80 transition-opacity">
                <Scissors className="h-8 w-8 text-red-800" />
                <h1 className="text-2xl font-bold">Barbearia Nova Era</h1>
              </Link>
              <nav className="hidden md:flex space-x-6">
                <Link href="/" className="hover:text-red-800 transition-colors">Início</Link>
                <Link href="/servicos" className="hover:text-red-800 transition-colors">Serviços</Link>
                <Link href="/sobre" className="hover:text-red-800 transition-colors">Sobre</Link>
                <Link href="/contato" className="hover:text-red-800 transition-colors">Contato</Link>
              </nav>
              <Button asChild className="bg-red-800 hover:bg-red-900">
                <Link href={whatsappUrl} target="_blank">
                  <Phone className="h-4 w-4 mr-2" />
                  Agendar
                </Link>
              </Button>
            </div>
            {/* Mobile Menu */}
            <nav className="md:hidden mt-4 flex flex-wrap gap-4 justify-center">
              <Link href="/" className="hover:text-red-800 transition-colors">Início</Link>
              <Link href="/servicos" className="hover:text-red-800 transition-colors">Serviços</Link>
              <Link href="/sobre" className="hover:text-red-800 transition-colors">Sobre</Link>
              <Link href="/contato" className="hover:text-red-800 transition-colors">Contato</Link>
            </nav>
          </div>
        </header>

        {/* Main Content */}
        <main className="min-h-screen">
          {children}
        </main>

        {/* Footer */}
        <footer className="bg-black border-t border-gray-800 py-8">
          <div className="container mx-auto px-4">
            <div className="flex flex-col md:flex-row items-center justify-between">
              <div className="flex items-center space-x-2 mb-4 md:mb-0">
                <Scissors className="h-6 w-6 text-red-800" />
                <span className="text-xl font-bold">Barbearia Nova Era</span>
              </div>
              <div className="flex items-center space-x-4">
                <span className="text-gray-400">Fale conosco:</span>
                <Button asChild variant="outline" size="sm" className="border-red-800 text-red-800 hover:bg-red-800 hover:text-white">
                  <Link href={whatsappUrl} target="_blank">
                    <Phone className="h-4 w-4 mr-2" />
                    (41) 98829-2926
                  </Link>
                </Button>
              </div>
            </div>
            <div className="border-t border-gray-800 mt-6 pt-6 text-center text-gray-400">
              <p>&copy; {new Date().getFullYear()} Barbearia Nova Era. Todos os direitos reservados.</p>
              <p className="mt-2">Dona Francisca, 100 - Rio Negrinho, SC</p>
            </div>
          </div>
        </footer>
      </body>
    </html>
  )
}
