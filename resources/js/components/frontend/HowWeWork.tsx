import { MessageSquare, Search, Cog, CheckCircle } from "lucide-react";
import { ArrowRight, Globe, Plane, Ship, Truck, Users } from "lucide-react";
const HowWeWork = () => {
  const steps = [
    {
      icon: MessageSquare,
      number: "01",
      title: "Consulta Inicial",
      description: "Analisamos suas necessidades específicas e objetivos comerciais para criar uma estratégia personalizada."
    },
    {
      icon: Search,
      number: "02",
      title: "Análise e Planejamento",
      description: "Realizamos estudos de viabilidade, análise de mercado e planejamento logístico detalhado."
    },
    {
      icon: Cog,
      number: "03",
      title: "Execução",
      description: "Implementamos a solução com gestão completa do processo, desde a documentação até a entrega."
    },
    {
      icon: CheckCircle,
      number: "04",
      title: "Acompanhamento",
      description: "Monitoramos todo o processo e fornecemos relatórios detalhados com suporte contínuo."
    }
  ];

  return (
    <section id="como-trabalhamos" className="py-20 bg-gradient-subtle">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-4xl font-bold text-corporate-navy mb-6">
            Como <span className="text-corporate-blue">Trabalhamos</span>
          </h2>
          <p className="text-xl text-corporate-gray max-w-3xl mx-auto">
            Nossa metodologia comprovada garante eficiência e transparência
            em todas as etapas do processo.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              {/* Connection Line */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-12 left-full w-full h-0.5 bg-gradient-to-r from-corporate-blue to-corporate-gold transform translate-x-4 -translate-y-1/2 z-0"></div>
              )}

              <div className="relative z-10 text-center">
                <div className="w-24 h-24 mx-auto mb-6 bg-white rounded-full shadow-corporate flex items-center justify-center border-4 border-corporate-blue/10">
                  <div className="w-12 h-12 bg-gradient-hero rounded-full flex items-center justify-center">
                    <step.icon className="h-6 w-6 text-white" />
                  </div>
                </div>

                <div className="mb-4">
                  <span className="text-4xl font-bold text-corporate-gold">{step.number}</span>
                </div>

                <h3 className="text-xl font-semibold text-corporate-navy mb-4">
                  {step.title}
                </h3>

                <p className="text-corporate-gray leading-relaxed">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="relative flex items-center justify-center overflow-hidden mt-16">
          {/* Fundo gradiente que é container de tudo */}
          <div className="absolute inset-0 hero-gradient"></div>

          {/* Elementos animados flutuando */}
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-1/4 left-1/4 animate-float">
              <Plane className="h-8 w-8 text-accent/30" />
            </div>
            <div className="absolute top-1/2 right-1/4 animate-float" style={{ animationDelay: '2s' }}>
              <Ship className="h-10 w-10 text-accent/20" />
            </div>
            <div className="absolute bottom-1/3 left-1/3 animate-float" style={{ animationDelay: '4s' }}>
              <Truck className="h-9 w-9 text-accent/25" />
            </div>
          </div>

          {/* Conteúdo principal fica dentro do container principal */}
          <div className="container mx-auto p-4 relative z-10">
            <div className="max-w-5xl mx-auto text-center text-white">
              <div className="mb-8 animate-slide-up" style={{ animationDelay: '0.5s' }}>
                <h3 className="text-3xl md:text-5xl font-bold leading-tight mb-6">
                  Compromisso com a Excelência
                </h3>
                <p className="text-white/90 text-lg leading-relaxed">
                  Em cada etapa, mantemos você informado sobre o progresso da sua operação.
                  Nossa equipe especializada está sempre disponível para esclarecer dúvidas
                  e garantir que tudo ocorra conforme planejado.
                </p>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default HowWeWork;