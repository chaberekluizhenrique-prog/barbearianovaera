import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Scissors, User, Eye, Phone, Clock, Star } from 'lucide-react'
import Link from "next/link"
import Image from "next/image"

export default function Servicos() {
  const whatsappNumber = "5541988292926"
  const whatsappMessage = "Olá! Gostaria de agendar um horário na Barbearia Nova Era."
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`

  const services = [
    {
      icon: <Scissors className="h-8 w-8" />,
      title: "Corte Masculino",
      description: "Cortes modernos e clássicos, sempre alinhados com seu estilo pessoal. Utilizamos técnicas tradicionais e tendências atuais.",
      features: ["Consulta personalizada", "Técnicas modernas", "Finalização profissional"],
      image: "/professional-barber-haircut.png"
    },
    {
      icon: <User className="h-8 w-8" />,
      title: "Barba",
      description: "Aparar, modelar e finalizar sua barba com técnicas profissionais. Cuidado completo para um visual impecável.",
      features: ["Aparar e modelar", "Hidratação", "Produtos de qualidade"],
      image: "/barber-shaving-client.png"
    },
    {
      icon: <Eye className="h-8 w-8" />,
      title: "Design de Sobrancelha",
      description: "Modelagem e design para um visual mais marcante e expressivo. Técnica especializada para o público masculino.",
      features: ["Design personalizado", "Técnica masculina", "Resultado natural"],
      image: "/male-eyebrow-design.png"
    }
  ]

  return (
    <div className="py-12">
      {/* Header Section */}
      <section className="py-16 bg-gradient-to-b from-gray-900 to-black">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-6">
            Nossos <span className="text-red-800">Serviços</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-8">
            Oferecemos uma gama completa de serviços especializados para cuidar do seu visual 
            com excelência e profissionalismo
          </p>
          <Button asChild size="lg" className="bg-red-800 hover:bg-red-900">
            <Link href={whatsappUrl} target="_blank">
              <Phone className="h-5 w-5 mr-2" />
              Agendar Agora
            </Link>
          </Button>
        </div>
      </section>

      {/* Services Gallery */}
      <section className="py-16 bg-gray-900">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Galeria dos <span className="text-red-800">Serviços</span></h2>
            <p className="text-gray-400">Veja alguns exemplos dos nossos trabalhos</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            <div className="bg-gray-800 rounded-lg p-4 border-2 border-gray-700">
              <Image
                src="/modern-mens-haircut-before-after.png"
                alt="Trabalho realizado - Corte"
                width={350}
                height={250}
                className="rounded-lg w-full h-auto"
              />
              <p className="text-center text-gray-400 mt-2 text-sm">Corte Moderno</p>
            </div>
            <div className="bg-gray-800 rounded-lg p-4 border-2 border-gray-700">
              <Image
                src="/well-groomed-styled-beard.png"
                alt="Trabalho realizado - Barba"
                width={350}
                height={250}
                className="rounded-lg w-full h-auto"
              />
              <p className="text-center text-gray-400 mt-2 text-sm">Barba Estilizada</p>
            </div>
            <div className="bg-gray-800 rounded-lg p-4 border-2 border-gray-700">
              <Image
                src="/placeholder.svg?height=250&width=350"
                alt="Trabalho realizado - Sobrancelha"
                width={350}
                height={250}
                className="rounded-lg w-full h-auto"
              />
              <p className="text-center text-gray-400 mt-2 text-sm">Design de Sobrancelha</p>
            </div>
          </div>
        </div>
      </section>

      {/* Detailed Services */}
      <section className="py-16 bg-black">
        <div className="container mx-auto px-4">
          <div className="space-y-16">
            {services.map((service, index) => (
              <div key={index} className={`grid lg:grid-cols-2 gap-12 items-center ${index % 2 === 1 ? 'lg:grid-flow-col-dense' : ''}`}>
                <div className={index % 2 === 1 ? 'lg:col-start-2' : ''}>
                  <div className="flex items-center mb-6">
                    <div className="text-red-800 mr-4">
                      {service.icon}
                    </div>
                    <h3 className="text-3xl font-bold">{service.title}</h3>
                  </div>
                  <p className="text-gray-300 mb-6 text-lg leading-relaxed">
                    {service.description}
                  </p>
                  <div className="mb-8">
                    <h4 className="text-xl font-semibold mb-4 text-red-800">O que inclui:</h4>
                    <ul className="space-y-2">
                      {service.features.map((feature, featureIndex) => (
                        <li key={featureIndex} className="flex items-center text-gray-300">
                          <Star className="h-4 w-4 text-red-800 mr-3" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <Button asChild size="lg" className="bg-red-800 hover:bg-red-900">
                    <Link href={whatsappUrl} target="_blank">
                      <Phone className="h-5 w-5 mr-2" />
                      Agendar {service.title}
                    </Link>
                  </Button>
                </div>
                <div className={`bg-gray-800 rounded-lg p-4 border-2 border-gray-700 ${index % 2 === 1 ? 'lg:col-start-1' : ''}`}>
                  <Image
                    src={service.image || "/placeholder.svg"}
                    alt={service.title}
                    width={400}
                    height={300}
                    className="rounded-lg w-full h-auto"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-gray-900">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold mb-6">Pronto para um <span className="text-red-800">Novo Visual?</span></h2>
            <p className="text-xl text-gray-300 mb-8">
              Entre em contato conosco e agende seu horário. Estamos prontos para cuidar do seu visual 
              com toda a qualidade e profissionalismo que você merece.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="bg-red-800 hover:bg-red-900">
                <Link href={whatsappUrl} target="_blank">
                  <Phone className="h-5 w-5 mr-2" />
                  Chamar no WhatsApp
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="border-red-800 text-red-800 hover:bg-red-800 hover:text-white">
                <Link href="/contato">
                  Ver Informações de Contato
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
