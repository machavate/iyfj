import { CheckCircle, Award, Shield, Target } from "lucide-react";

const About = () => {
  const values = [
    {
      icon: Shield,
      title: "Confiança",
      description: "Transparência e segurança em todas as operações"
    },
    {
      icon: Target,
      title: "Eficiência",
      description: "Soluções otimizadas para reduzir custos e tempo"
    },
    {
      icon: Award,
      title: "Excelência",
      description: "Qualidade superior em todos os nossos serviços"
    },
    {
      icon: CheckCircle,
      title: "Resultados",
      description: "Compromisso com o sucesso dos nossos clientes"
    }
  ];

  return (
    <section id="sobre" className="py-20 bg-gradient-subtle">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl md:text-4xl font-bold text-primary mb-6">
              Sobre a <span className="text-corporate-blue">IYFJ-Import & Export</span>
            </h2>
            
            <p className="text-lg text-corporate-gray mb-8 leading-relaxed">
              Com mais de 15 anos de experiência no mercado global, somos uma empresa 
              especializada em soluções completas de importação e exportação. Nossa missão 
              é conectar empresas ao mercado internacional de forma eficiente e segura.
            </p>

            <p className="text-lg text-corporate-gray mb-8 leading-relaxed">
              Oferecemos um portfólio abrangente de serviços que incluem consultoria 
              especializada, gestão logística, assessoria aduaneira e muito mais. Nossa 
              equipe de especialistas está preparada para atender às necessidades específicas 
              de cada cliente.
            </p>

            <div className="grid grid-cols-2 gap-6">
              <div className="text-center">
                <h3 className="text-2xl font-semibold text-corporate-navy mb-2">15+</h3>
                <p className="text-corporate-gray">Anos de Experiência</p>
              </div>
              <div className="text-center">
                <h3 className="text-2xl font-semibold text-corporate-navy mb-2">24/7</h3>
                <p className="text-corporate-gray">Suporte ao Cliente</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {values.map((value, index) => (
              <div 
                key={index} 
                className="bg-white p-6 rounded-lg shadow-subtle hover:shadow-corporate transition-all duration-300"
              >
                <div className="w-12 h-12 bg-gradient-hero rounded-lg flex items-center justify-center mb-4">
                  <value.icon className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-corporate-navy mb-2">
                  {value.title}
                </h3>
                <p className="text-corporate-gray">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;