import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { MapPin, Phone, Clock, Mail, Navigation } from 'lucide-react'
import Link from "next/link"
import Image from "next/image"

export default function Contato() {
  const whatsappNumber = "5541988292926"
  const whatsappMessage = "Olá! Gostaria de agendar um horário na Barbearia Nova Era."
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`

  return (
    <div className="py-12">
      {/* Header Section */}
      <section className="py-16 bg-gradient-to-b from-gray-900 to-black">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-6">
            Entre em <span className="text-red-800">Contato</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-8">
            Estamos prontos para atender você da melhor forma. Entre em contato conosco 
            e agende seu horário na Barbearia Nova Era.
          </p>
          <Button asChild size="lg" className="bg-red-800 hover:bg-red-900">
            <Link href={whatsappUrl} target="_blank">
              <Phone className="h-5 w-5 mr-2" />
              Chamar no WhatsApp
            </Link>
          </Button>
        </div>
      </section>

      {/* Contact Information */}
      <section className="py-16 bg-gray-900">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Details */}
            <div>
              <h2 className="text-3xl font-bold mb-8">Informações de <span className="text-red-800">Contato</span></h2>
              <div className="space-y-8">
                <Card className="bg-black border-gray-800">
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-4">
                      <MapPin className="h-6 w-6 text-red-800 mt-1" />
                      <div>
                        <h3 className="font-semibold mb-2 text-white">Endereço</h3>
                        <p className="text-gray-400 mb-2">
                          Dona Francisca, 100<br />
                          Rio Negrinho, SC
                        </p>
                        <Button asChild variant="outline" size="sm" className="border-red-800 text-red-800 hover:bg-red-800 hover:text-white">
                          <a href="https://maps.google.com/?q=Dona+Francisca+100+Rio+Negrinho+SC" target="_blank">
                            <Navigation className="h-4 w-4 mr-2" />
                            Ver no Mapa
                          </a>
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-black border-gray-800">
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-4">
                      <Phone className="h-6 w-6 text-red-800 mt-1" />
                      <div>
                        <h3 className="font-semibold mb-2 text-white">WhatsApp</h3>
                        <p className="text-gray-400 mb-2">(41) 98829-2926</p>
                        <Button asChild variant="outline" size="sm" className="border-red-800 text-red-800 hover:bg-red-800 hover:text-white">
                          <Link href={whatsappUrl} target="_blank">
                            <Phone className="h-4 w-4 mr-2" />
                            Enviar Mensagem
                          </Link>
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-black border-gray-800">
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-4">
                      <Clock className="h-6 w-6 text-red-800 mt-1" />
                      <div>
                        <h3 className="font-semibold mb-2 text-white">Horário de Funcionamento</h3>
                        <div className="text-gray-400 space-y-1">
                          <p><strong>Segunda a Sexta:</strong> 8h às 18h</p>
                          <p><strong>Sábado:</strong> 8h às 16h</p>
                          <p><strong>Domingo:</strong> Fechado</p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>

            {/* Location Image */}
            <div>
              <h2 className="text-3xl font-bold mb-8">Nossa <span className="text-red-800">Localização</span></h2>
              <div className="space-y-6">
                <div className="bg-gray-800 rounded-lg p-4 border-2 border-gray-700">
                  <Image
                    src="/placeholder.svg?height=300&width=500"
                    alt="Localização da Barbearia Nova Era"
                    width={500}
                    height={300}
                    className="rounded-lg w-full h-auto"
                  />
                  <p className="text-center text-gray-400 mt-2 text-sm">Dona Francisca, 100 - Rio Negrinho, SC</p>
                </div>
                <div className="bg-gray-800 rounded-lg p-4 border-2 border-gray-700">
                  <Image
                    src="/placeholder.svg?height=250&width=500"
                    alt="Vista da rua da Barbearia Nova Era"
                    width={500}
                    height={250}
                    className="rounded-lg w-full h-auto"
                  />
                  <p className="text-center text-gray-400 mt-2 text-sm">Fácil acesso e estacionamento</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How to Get There */}
      <section className="py-16 bg-black">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">Como <span className="text-red-800">Chegar</span></h2>
              <p className="text-gray-400">Informações para facilitar sua visita</p>
            </div>
            <div className="grid md:grid-cols-2 gap-8">
              <Card className="bg-gray-900 border-gray-800">
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold mb-4 text-red-800">De Carro</h3>
                  <ul className="space-y-2 text-gray-300">
                    <li>• Localizada na Rua Dona Francisca, número 100</li>
                    <li>• Fácil acesso pela via principal</li>
                    <li>• Estacionamento disponível na rua</li>
                    <li>• Ponto de referência: Centro de Rio Negrinho</li>
                  </ul>
                </CardContent>
              </Card>
              <Card className="bg-gray-900 border-gray-800">
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold mb-4 text-red-800">Transporte Público</h3>
                  <ul className="space-y-2 text-gray-300">
                    <li>• Próximo ao centro da cidade</li>
                    <li>• Acesso fácil por linhas de ônibus urbano</li>
                    <li>• Ponto de ônibus a poucos metros</li>
                    <li>• Localização central e acessível</li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-16 bg-gray-900">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold mb-6">Pronto para <span className="text-red-800">Agendar?</span></h2>
            <p className="text-xl text-gray-300 mb-8">
              Entre em contato conosco pelo WhatsApp e agende seu horário de forma rápida e prática. 
              Estamos ansiosos para cuidar do seu visual!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="bg-red-800 hover:bg-red-900">
                <Link href={whatsappUrl} target="_blank">
                  <Phone className="h-5 w-5 mr-2" />
                  Agendar pelo WhatsApp
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="border-red-800 text-red-800 hover:bg-red-800 hover:text-white">
                <Link href="/servicos">
                  Ver Nossos Serviços
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="py-16 bg-black">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Conheça Nosso <span className="text-red-800">Espaço</span></h2>
            <p className="text-gray-400">Algumas imagens do nosso ambiente</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-gray-800 rounded-lg p-4 border-2 border-gray-700">
              <Image
                src="/placeholder.svg?height=250&width=350"
                alt="Entrada da barbearia"
                width={350}
                height={250}
                className="rounded-lg w-full h-auto"
              />
              <p className="text-center text-gray-400 mt-2 text-sm">Nossa entrada</p>
            </div>
            <div className="bg-gray-800 rounded-lg p-4 border-2 border-gray-700">
              <Image
                src="/placeholder.svg?height=250&width=350"
                alt="Interior da barbearia"
                width={350}
                height={250}
                className="rounded-lg w-full h-auto"
              />
              <p className="text-center text-gray-400 mt-2 text-sm">Ambiente interno</p>
            </div>
            <div className="bg-gray-800 rounded-lg p-4 border-2 border-gray-700">
              <Image
                src="/placeholder.svg?height=250&width=350"
                alt="Área de espera"
                width={350}
                height={250}
                className="rounded-lg w-full h-auto"
              />
              <p className="text-center text-gray-400 mt-2 text-sm">Área de espera</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
