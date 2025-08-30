import { Ship, Plane, Truck, FileText, Globe, Users, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import servicesIcon from "@/assets/services-icon.jpg";

const Services = () => {
  const services = [
    {
      icon: Ship,
      image: servicesIcon, // Use servicesIcon as placeholder
      title: "Importação Marítima",
      description: "Transporte marítimo seguro e econômico para grandes volumes de mercadorias.",
      features: ["FCL e LCL", "Seguro de carga", "Tracking em tempo real"],
    },
    {
      icon: Plane,
      image: servicesIcon,
      title: "Importação Aérea",
      description: "Soluções rápidas para mercadorias urgentes e de alto valor agregado.",
      features: ["Express delivery", "Carga refrigerada", "Documentação completa"],
    },
    {
      icon: Truck,
      image: servicesIcon,
      title: "Transporte Terrestre",
      description: "Logística terrestre eficiente para distribuição nacional e regional.",
      features: ["Entrega porta a porta", "Rastreamento GPS", "Seguro total"],
    },
    {
      icon: FileText,
      image: servicesIcon,
      title: "Assessoria Aduaneira",
      description: "Consultoria especializada em processos aduaneiros e documentação.",
      features: ["Licenças de importação", "Classificação fiscal", "Regimes especiais"],
    },
    {
      icon: Globe,
      image: servicesIcon,
      title: "Comércio Exterior",
      description: "Consultoria estratégica para expansão no mercado internacional.",
      features: ["Análise de mercado", "Estratégias de entrada", "Compliance internacional"],
    },
    {
      icon: Users,
      image: servicesIcon,
      title: "Consultoria Personalizada",
      description: "Soluções customizadas para necessidades específicas do seu negócio.",
      features: ["Análise de viabilidade", "Otimização de custos", "Gestão de projetos"],
    },
  ];

  const transportModes = [
    {
      image: "/aereo2.jpg",
      title: "Transporte Aéreo",
      description: "Rapidez e segurança para cargas urgentes e produtos de alto valor.",
      features: ["Entrega expressa", "Rastreamento em tempo real", "Seguro incluso"],
    },
    {
      image: "/maritimo.jpg",
      title: "Transporte Marítimo",
      description: "Solução econômica para grandes volumes e cargas pesadas.",
      features: ["Melhor custo-benefício", "Grandes volumes", "Portos estratégicos"],
    },
    {
      image: "/terrestre.jpg",
      title: "Transporte Terrestre",
      description: "Flexibilidade para entregas regionais e distribuição local.",
      features: ["Entrega porta a porta", "Flexibilidade de rotas", "Cobertura regional"],
    },
  ];

  return (
    <section id="servicos" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <div className="flex justify-center mb-6">
            <img
              src={servicesIcon}
              alt="Serviços"
              className="w-16 h-16 rounded-lg shadow-subtle"
            />
          </div>
          <h2 className="text-4xl md:text-4xl font-bold text-[#1b1b18] dark:text-[#EDEDEC] mb-6 animate-slide-up" style={{ animationDelay: "0.5s" }}>
            Nossos <span className="text-corporate-blue">Serviços</span>
          </h2>
          <p className="text-xl text-[#1b1b18]/80 dark:text-[#EDEDEC]/80 max-w-3xl mx-auto">
            Oferecemos uma gama completa de serviços de importação e exportação
            para atender todas as necessidades do seu negócio.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="group relative bg-white dark:bg-[#1b1b18] rounded-lg shadow-lg overflow-hidden transform transition-all duration-500 hover:scale-105 animate-fade-in"
              style={{ animationDelay: `${0.7 + index * 0.2}s` }}
            >

              {/* Content */}
              <div className="p-6">
                <div className="w-12 h-12 bg-gradient-hero rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                  <service.icon className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-[#1b1b18] dark:text-[#EDEDEC] mb-2">
                  {service.title}
                </h3>
                <p className="text-[#1b1b18]/80 dark:text-[#EDEDEC]/80 mb-4">
                  {service.description}
                </p>
                <ul className="space-y-2 mb-4">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center text-sm text-[#1b1b18]/80 dark:text-[#EDEDEC]/80">
                      <div className="w-2 h-2 bg-accent rounded-full mr-3"></div>
                      {feature}
                    </li>
                  ))}
                </ul>
                <Button
                  variant="link"
                  className="text-accent hover:text-accent/80 p-0"
                >
                  Ver Detalhes
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-20 scroll-animate">
          <h3 className="text-3xl font-bold text-center text-[#1b1b18] dark:text-[#EDEDEC] mb-12 animate-slide-up" style={{ animationDelay: "0.5s" }}>
            Modalidades de Transporte
          </h3>

          <div className="grid md:grid-cols-3 gap-8">
            {transportModes.map((mode, index) => (
              <div
                key={index}
                className="group relative bg-white dark:bg-[#1b1b18] rounded-lg shadow-lg overflow-hidden transform transition-all duration-500 hover:scale-105 animate-fade-in"
                style={{ animationDelay: `${0.7 + index * 0.2}s` }}
              >
                {/* Image */}
                <div className="relative w-full h-64">
                  {mode.image ? (
                    <img
                      src={mode.image}
                      alt={mode.title}
                      className="w-full h-full object-cover transition-opacity duration-300 group-hover:opacity-80"
                    />
                  ) : (
                    <div className="w-full h-full bg-gray-200 dark:bg-gray-700 flex items-center justify-center">
                      <span className="text-gray-500 dark:text-gray-400">Sem Imagem</span>
                    </div>
                  )}
                  <div className="absolute inset-0 bg-blue-900/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-[#1b1b18] dark:text-[#EDEDEC] mb-2">
                    {mode.title}
                  </h3>
                  <p className="text-[#1b1b18]/80 dark:text-[#EDEDEC]/80 mb-4">
                    {mode.description}
                  </p>
                  <ul className="space-y-2 mb-4">
                    {mode.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center text-sm text-[#1b1b18]/80 dark:text-[#EDEDEC]/80">
                        <div className="w-2 h-2 bg-accent rounded-full mr-3"></div>
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Button
                    variant="link"
                    className="text-accent hover:text-accent/80 p-0"
                  >
                    Ver Detalhes
                    <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;