import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Phone, Scissors, Star, MapPin } from 'lucide-react'
import Link from "next/link"
import Image from "next/image"

export default function Home() {
  const whatsappNumber = "5541988292926"
  const whatsappMessage = "Olá! Gostaria de agendar um horário na Barbearia Nova Era."
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`

  return (
    <div>
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-b from-gray-900 to-black">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-5xl md:text-6xl font-bold mb-6">
                Barbearia <span className="text-red-800">Nova Era</span>
              </h2>
              <p className="text-xl md:text-2xl text-gray-300 mb-6">
                Tradição e modernidade em cada corte
              </p>
              <p className="text-lg text-gray-400 mb-8">
                Bem-vindo à nova era da barbearia em Rio Negrinho. Oferecemos serviços de qualidade 
                com atendimento personalizado para o homem moderno.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button asChild size="lg" className="bg-red-800 hover:bg-red-900 text-lg px-8 py-3">
                  <Link href={whatsappUrl} target="_blank">
                    <Phone className="h-5 w-5 mr-2" />
                    Agendar Horário
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg" className="border-gray-600 text-white hover:bg-gray-800 text-lg px-8 py-3">
                  <Link href="/servicos">
                    Ver Serviços
                  </Link>
                </Button>
              </div>
            </div>
            <div className="relative">
              <div className="bg-gray-800 rounded-lg p-4 border-2 border-gray-700">
                <Image
                  src="/barbearia-moderna.png"
                  alt="Interior da Barbearia Nova Era"
                  width={600}
                  height={400}
                  className="rounded-lg w-full h-auto"
                />
                <p className="text-center text-gray-400 mt-2 text-sm">Interior da Barbearia Nova Era</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Services Preview */}
      <section className="py-16 bg-gray-900">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold mb-4">Nossos <span className="text-red-800">Serviços</span></h3>
            <p className="text-gray-400">Conheça alguns dos nossos principais serviços</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            <Card className="bg-black border-gray-800 hover:border-red-800 transition-colors">
              <CardContent className="p-6">
                <div className="mb-4">
                  <Image
                    src="/modern-mens-haircut.png"
                    alt="Corte Masculino"
                    width={300}
                    height={200}
                    className="rounded-lg w-full h-48 object-cover"
                  />
                </div>
                <h4 className="text-xl font-semibold mb-2 text-white">Corte Masculino</h4>
                <p className="text-gray-400">Cortes modernos e clássicos</p>
              </CardContent>
            </Card>
            <Card className="bg-black border-gray-800 hover:border-red-800 transition-colors">
              <CardContent className="p-6">
                <div className="mb-4">
                  <Image
                    src="/well-trimmed-styled-beard.png"
                    alt="Barba"
                    width={300}
                    height={200}
                    className="rounded-lg w-full h-48 object-cover"
                  />
                </div>
                <h4 className="text-xl font-semibold mb-2 text-white">Barba</h4>
                <p className="text-gray-400">Aparar e modelar com técnicas profissionais</p>
              </CardContent>
            </Card>
            <Card className="bg-black border-gray-800 hover:border-red-800 transition-colors">
              <CardContent className="p-6">
                <div className="mb-4">
                  <Image
                    src="/masculine-eyebrow-design.png"
                    alt="Design de Sobrancelha"
                    width={300}
                    height={200}
                    className="rounded-lg w-full h-48 object-cover"
                  />
                </div>
                <h4 className="text-xl font-semibold mb-2 text-white">Design de Sobrancelha</h4>
                <p className="text-gray-400">Modelagem para um visual marcante</p>
              </CardContent>
            </Card>
          </div>
          <div className="text-center">
            <Button asChild size="lg" variant="outline" className="border-red-800 text-red-800 hover:bg-red-800 hover:text-white">
              <Link href="/servicos">
                Ver Todos os Serviços
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Location Preview */}
      <section className="py-16 bg-black">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-3xl font-bold mb-6">Venha nos <span className="text-red-800">Conhecer</span></h3>
              <div className="space-y-4 mb-8">
                <div className="flex items-center space-x-3">
                  <MapPin className="h-5 w-5 text-red-800" />
                  <span className="text-gray-300">Dona Francisca, 100 - Rio Negrinho, SC</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Phone className="h-5 w-5 text-red-800" />
                  <span className="text-gray-300">(41) 98829-2926</span>
                </div>
              </div>
              <Button asChild size="lg" className="bg-red-800 hover:bg-red-900">
                <Link href="/contato">
                  Ver Mais Informações
                </Link>
              </Button>
            </div>
            <div className="bg-gray-800 rounded-lg p-4 border-2 border-gray-700">
              <Image
                src="/modern-barbershop-facade.png"
                alt="Fachada da Barbearia Nova Era"
                width={500}
                height={300}
                className="rounded-lg w-full h-auto"
              />
              <p className="text-center text-gray-400 mt-2 text-sm">Nossa localização em Rio Negrinho</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
