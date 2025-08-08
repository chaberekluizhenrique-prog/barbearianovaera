import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Phone, Star, Award, Users, Clock } from 'lucide-react'
import Link from "next/link"
import Image from "next/image"

export default function Sobre() {
  const whatsappNumber = "5541988292926"
  const whatsappMessage = "Olá! Gostaria de agendar um horário na Barbearia Nova Era."
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`

  const values = [
    {
      icon: <Star className="h-8 w-8" />,
      title: "Qualidade",
      description: "Compromisso com a excelência em cada serviço prestado"
    },
    {
      icon: <Users className="h-8 w-8" />,
      title: "Atendimento Personalizado",
      description: "Cada cliente é único e merece atenção especial"
    },
    {
      icon: <Award className="h-8 w-8" />,
      title: "Profissionalismo",
      description: "Técnicas modernas com a tradição da barbearia clássica"
    },
    {
      icon: <Clock className="h-8 w-8" />,
      title: "Pontualidade",
      description: "Respeitamos seu tempo e seus compromissos"
    }
  ]

  return (
    <div className="py-12">
      {/* Header Section */}
      <section className="py-16 bg-gradient-to-b from-gray-900 to-black">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-5xl font-bold mb-6">
                Sobre a <span className="text-red-800">Nova Era</span>
              </h1>
              <p className="text-xl text-gray-300 mb-6">
                Uma nova era começou em Rio Negrinho
              </p>
              <p className="text-lg text-gray-400 leading-relaxed">
                A Barbearia Nova Era nasceu com o propósito de revolucionar o conceito de barbearia 
                em Rio Negrinho, combinando tradição, modernidade e atendimento de excelência.
              </p>
            </div>
            <div className="bg-gray-800 rounded-lg p-4 border-2 border-gray-700">
              <Image
                src="/placeholder.svg?height=400&width=600"
                alt="Equipe da Barbearia Nova Era"
                width={600}
                height={400}
                className="rounded-lg w-full h-auto"
              />
              <p className="text-center text-gray-400 mt-2 text-sm">Nossa equipe de profissionais</p>
            </div>
          </div>
        </div>
      </section>

      {/* Nossa História */}
      <section className="py-16 bg-gray-900">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">Nossa <span className="text-red-800">História</span></h2>
              <p className="text-gray-400">Como tudo começou</p>
            </div>
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="bg-gray-800 rounded-lg p-4 border-2 border-gray-700">
                <Image
                  src="/placeholder.svg?height=350&width=500"
                  alt="Preparação da Barbearia Nova Era"
                  width={500}
                  height={350}
                  className="rounded-lg w-full h-auto"
                />
                <p className="text-center text-gray-400 mt-2 text-sm">Preparando nosso espaço</p>
              </div>
              <div>
                <h3 className="text-2xl font-semibold mb-6 text-red-800">O Início de Uma Nova Era</h3>
                <div className="space-y-4 text-gray-300">
                  <p>
                    A Barbearia Nova Era nasceu do sonho de criar um espaço único em Rio Negrinho, 
                    onde tradição e modernidade se encontram para oferecer a melhor experiência em 
                    cuidados masculinos.
                  </p>
                  <p>
                    Somos uma barbearia nova, mas nossa equipe traz anos de experiência e paixão 
                    pela arte de cuidar do visual masculino. Cada detalhe foi pensado para 
                    proporcionar conforto e qualidade.
                  </p>
                  <p>
                    Nosso compromisso é com a excelência, desde o primeiro contato até a finalização 
                    do serviço, sempre respeitando a individualidade de cada cliente.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Nossos Valores */}
      <section className="py-16 bg-black">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Nossos <span className="text-red-800">Valores</span></h2>
            <p className="text-gray-400">O que nos move todos os dias</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <Card key={index} className="bg-gray-900 border-gray-800 hover:border-red-800 transition-colors">
                <CardContent className="p-6 text-center">
                  <div className="text-red-800 mb-4 flex justify-center">
                    {value.icon}
                  </div>
                  <h3 className="text-xl font-semibold mb-3 text-white">{value.title}</h3>
                  <p className="text-gray-400">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Nosso Espaço */}
      <section className="py-16 bg-gray-900">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Nosso <span className="text-red-800">Espaço</span></h2>
            <p className="text-gray-400">Um ambiente pensado para você</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-gray-800 rounded-lg p-4 border-2 border-gray-700">
              <Image
                src="/placeholder.svg?height=250&width=350"
                alt="Estação de trabalho"
                width={350}
                height={250}
                className="rounded-lg w-full h-auto"
              />
              <p className="text-center text-gray-400 mt-2 text-sm">Estações de trabalho modernas</p>
            </div>
            <div className="bg-gray-800 rounded-lg p-4 border-2 border-gray-700">
              <Image
                src="/placeholder.svg?height=250&width=350"
                alt="Área de espera"
                width={350}
                height={250}
                className="rounded-lg w-full h-auto"
              />
              <p className="text-center text-gray-400 mt-2 text-sm">Área de espera confortável</p>
            </div>
            <div className="bg-gray-800 rounded-lg p-4 border-2 border-gray-700">
              <Image
                src="/placeholder.svg?height=250&width=350"
                alt="Produtos profissionais"
                width={350}
                height={250}
                className="rounded-lg w-full h-auto"
              />
              <p className="text-center text-gray-400 mt-2 text-sm">Produtos de qualidade</p>
            </div>
          </div>
        </div>
      </section>

      {/* Por que escolher a Nova Era */}
      <section className="py-16 bg-black">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">Por que escolher a <span className="text-red-800">Nova Era?</span></h2>
            </div>
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <ul className="space-y-4 text-gray-300">
                  <li className="flex items-start">
                    <Star className="text-red-800 mr-3 mt-1 h-5 w-5" />
                    <div>
                      <strong>Profissionais qualificados:</strong> Nossa equipe possui anos de experiência 
                      e está sempre se atualizando com as últimas tendências.
                    </div>
                  </li>
                  <li className="flex items-start">
                    <Star className="text-red-800 mr-3 mt-1 h-5 w-5" />
                    <div>
                      <strong>Atendimento personalizado:</strong> Cada cliente recebe atenção exclusiva 
                      e um serviço adaptado ao seu estilo.
                    </div>
                  </li>
                  <li className="flex items-start">
                    <Star className="text-red-800 mr-3 mt-1 h-5 w-5" />
                    <div>
                      <strong>Ambiente moderno:</strong> Espaço confortável e acolhedor, pensado 
                      para proporcionar uma experiência única.
                    </div>
                  </li>
                  <li className="flex items-start">
                    <Star className="text-red-800 mr-3 mt-1 h-5 w-5" />
                    <div>
                      <strong>Técnicas atualizadas:</strong> Combinamos métodos tradicionais com 
                      as mais modernas técnicas de barbearia.
                    </div>
                  </li>
                  <li className="flex items-start">
                    <Star className="text-red-800 mr-3 mt-1 h-5 w-5" />
                    <div>
                      <strong>Compromisso com a qualidade:</strong> Nossa prioridade é sempre a 
                      satisfação e o bem-estar dos nossos clientes.
                    </div>
                  </li>
                </ul>
              </div>
              <div className="bg-gray-800 rounded-lg p-4 border-2 border-gray-700">
                <Image
                  src="/placeholder.svg?height=400&width=500"
                  alt="Cliente satisfeito"
                  width={500}
                  height={400}
                  className="rounded-lg w-full h-auto"
                />
                <p className="text-center text-gray-400 mt-2 text-sm">Satisfação garantida</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-gray-900">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold mb-6">Faça Parte da <span className="text-red-800">Nova Era</span></h2>
            <p className="text-xl text-gray-300 mb-8">
              Venha conhecer nosso espaço e descobrir por que somos a nova referência em barbearia 
              em Rio Negrinho. Agende seu horário e experimente a diferença.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="bg-red-800 hover:bg-red-900">
                <Link href={whatsappUrl} target="_blank">
                  <Phone className="h-5 w-5 mr-2" />
                  Agendar Horário
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="border-red-800 text-red-800 hover:bg-red-800 hover:text-white">
                <Link href="/contato">
                  Falar Conosco
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
