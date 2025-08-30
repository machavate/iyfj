import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const Contact = () => {
  const contactInfo = [
    {
      icon: Phone,
      title: "Telefone",
      info: "+258 85 600 0400",
      subtitle: "Seg-Sex: 9:00 - 18:00"
    },
    {
      icon: Mail,
      title: "Email",
      info: "iyfjimportacoes@gmail.com",
      subtitle: "Resposta em 24h"
    },
    {
      icon: MapPin,
      title: "Endereço",
      info: "512,Matola Av.Samora Machel,rua 12314",
      subtitle: "Cidade da Matola,Maputo"
    },
    {
      icon: Clock,
      title: "Horário",
      info: "09:00 - 18:00",
      subtitle: "Segunda a Sexta-feira"
    }
  ];

  return (
    <section id="contacto" className="py-20 bg-gradient-subtle">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-4xl font-bold text-corporate-navy mb-6">
            Entre em <span className="text-corporate-blue">Contacto</span>
          </h2>
          <p className="text-xl text-corporate-gray max-w-3xl mx-auto">
            Estamos prontos para ajudar sua empresa a crescer no mercado internacional. 
            Entre em contacto connosco hoje mesmo.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16">
          {/* Contact Information */}
          <div>
            <h3 className="text-2xl font-semibold text-corporate-navy mb-8">
              Informações de Contacto
            </h3>
            
            <div className="grid sm:grid-cols-2 gap-6 mb-8">
              {contactInfo.map((contact, index) => (
                <div key={index} className="bg-white p-6 rounded-lg shadow-subtle hover:shadow-corporate transition-all duration-300">
                  <div className="w-12 h-12 bg-gradient-hero rounded-lg flex items-center justify-center mb-4">
                    <contact.icon className="h-6 w-6 text-white" />
                  </div>
                  <h4 className="font-semibold text-corporate-navy mb-1">
                    {contact.title}
                  </h4>
                  <p className="text-corporate-blue font-medium mb-1">
                    {contact.info}
                  </p>
                  <p className="text-sm text-corporate-gray">
                    {contact.subtitle}
                  </p>
                </div>
              ))}
            </div>

            <div className="bg-white p-8 rounded-lg shadow-subtle">
              <h4 className="text-xl font-semibold text-corporate-navy mb-4">
                Porquê Escolher a IYFJ-Import & Export?
              </h4>
              <ul className="space-y-3">
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-corporate-gold rounded-full mr-4"></div>
                  <span className="text-corporate-gray">Experiência comprovada de 15+ anos</span>
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-corporate-gold rounded-full mr-4"></div>
                  <span className="text-corporate-gray">Equipe especializada e certificada</span>
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-corporate-gold rounded-full mr-4"></div>
                  <span className="text-corporate-gray">Suporte 24/7 em português</span>
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-corporate-gold rounded-full mr-4"></div>
                  <span className="text-corporate-gray">Soluções personalizadas</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white p-8 rounded-lg shadow-subtle">
            <h3 className="text-2xl font-semibold text-corporate-navy mb-6">
              Solicitar Orçamento
            </h3>
            
            <form className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-corporate-navy mb-2">
                    Nome *
                  </label>
                  <Input placeholder="Seu nome completo" className="border-border focus:border-corporate-blue" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-corporate-navy mb-2">
                    Empresa *
                  </label>
                  <Input placeholder="Nome da empresa" className="border-border focus:border-corporate-blue" />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-corporate-navy mb-2">
                    Email *
                  </label>
                  <Input type="email" placeholder="seu@email.com" className="border-border focus:border-corporate-blue" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-corporate-navy mb-2">
                    Telefone
                  </label>
                  <Input placeholder="+258 xxx xxx xxx" className="border-border focus:border-corporate-blue" />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-corporate-navy mb-2">
                  Tipo de Serviço
                </label>
                <select className="w-full p-3 border border-border rounded-md focus:border-corporate-blue focus:outline-none">
                  <option value="">Selecione um serviço</option>
                  <option value="importacao">Importação</option>
                  <option value="exportacao">Exportação</option>
                  <option value="consultoria">Consultoria</option>
                  <option value="outros">Outros</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-corporate-navy mb-2">
                  Mensagem *
                </label>
                
              </div>

              <Button className="w-full bg-gradient-accent hover:shadow-gold py-6 text-lg">
                Enviar Solicitação
              </Button>

              <p className="text-sm text-corporate-gray text-center">
                Responderemos em até 24 horas úteis
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
