import { Phone, Mail, MapPin, Linkedin, Facebook, Twitter } from "lucide-react";
import Logo from "@/lib/logo.jpg"

const Footer = () => {
  const quickLinks = [
    { label: "Início", href: "#inicio" },
    { label: "Sobre Nós", href: "#sobre" },
    { label: "Serviços", href: "#servicos" },
    { label: "Como Trabalhamos", href: "#como-trabalhamos" }
  ];

  const services = [
    { label: "Importação Marítima", href: "#servicos" },
    { label: "Importação Aérea", href: "#servicos" },
    { label: "Transporte Terrestre", href: "#servicos" },
    { label: "Assessoria Aduaneira", href: "#servicos" }
  ];

  return (
    <footer className="bg-gradient-blue text-white">
      <div className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <div className="flex items-center space-x-2 mb-6">
              <div className="w-12 h-12 bg-gradient-accent rounded-lg flex items-center justify-center">
                <img
                  src={Logo}
                  alt="IYFJ-Import & Export"
                  className="h-12 w-auto"
                />
              </div>
              <span className="text-2xl font-bold">IYFJ-Import & Export</span>
            </div>
            <p className="text-white/80 mb-6 leading-relaxed">
              Conectando empresas ao mercado global com soluções completas
              em importação e exportação há mais de 15 anos.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-corporate-gold transition-colors">
                <Linkedin className="h-5 w-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-corporate-gold transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-corporate-gold transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-semibold mb-6">Links Rápidos</h3>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-white/80 hover:text-corporate-gold transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-xl font-semibold mb-6">Serviços</h3>
            <ul className="space-y-3">
              {services.map((service, index) => (
                <li key={index}>
                  <a
                    href={service.href}
                    className="text-white/80 hover:text-corporate-gold transition-colors"
                  >
                    {service.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-xl font-semibold mb-6">Contacto</h3>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 text-corporate-gold mt-1 flex-shrink-0" />
                <div>
                  <p className="text-white/80 text-sm">
                    512,Matola Av.Samora Machel,rua 12314<br />
                   Cidade da Matola,Maputo
                  </p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-corporate-gold flex-shrink-0" />
                <p className="text-white/80 text-sm">+258 87 966 6340</p>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-corporate-gold flex-shrink-0" />
                <p className="text-white/80 text-sm">iyfjimportacoes@gmail.com</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/20">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-white/60 text-sm">
              © 2025 IYFJ. Todos os direitos reservados.
            </p>
            <div className="flex space-x-6 text-sm">
              <a href="#" className="text-white/60 hover:text-corporate-gold transition-colors">
                Política de Privacidade
              </a>
              <a href="#" className="text-white/60 hover:text-corporate-gold transition-colors">
                Termos de Serviço
              </a>
              <a href="#" className="text-white/60 hover:text-corporate-gold transition-colors">
                Cookies
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
