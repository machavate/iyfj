import { useState, useEffect } from "react";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const images = [
  "/hero8.jpg",
  "/hero7.jpeg",
  "/hero9.jpg",
];

const Hero = () => {
  const [currentImage, setCurrentImage] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % images.length);
    }, 10000); // muda a cada 5 segundos
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="inicio"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Slider de fundo */}
      <div className="absolute inset-0">
        {images.map((src, index) => (
  <img
    key={index}
    src={src}
    alt={`Slide ${index + 1}`}
    className={`absolute inset-0 w-full h-full object-[center_top] sm:object-center sm:object-cover transition-opacity duration-1000 ${
      index === currentImage ? "opacity-100" : "opacity-0"
    }`}
  />
))}

        {/* Overlay azul para unificar o tom */}
        <div className="absolute inset-0 bg-blue-900/60"></div>
      </div>

      {/* Conteúdo */}
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-5xl mx-auto text-center text-white">
          <div
            className="mt-16 sm:mt-24 mb-8 sm:mb-9 animate-slide-up"
            style={{ animationDelay: "0.5s" }}
          >
            <h2 className="text-3xl md:text-5xl font-bold leading-tight mb-6">
              Conectamos o Mundo
              <span className="block text-accent">Através do Comércio</span>
            </h2>

            <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto leading-relaxed">
              Especialistas em comércio internacional com transporte aéreo,
              marítimo e terrestre. Mais de uma década conectando empresas
              moçambicanas aos mercados globais.
            </p>
          </div>

          {/* Botões */}
          <div
            className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-slide-up"
            style={{ animationDelay: "1s" }}
          >
            <Button
              size="lg"
              className="bg-gradient-accent hover:shadow-gold text-lg px-8 py-6 group"
            >
              Solicitar Orçamento
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            <a href="#servicos">
              <Button
                size="lg"
                variant="outline"
                className="text-lg px-8 py-4 border-white/30 text-gray-200 bg-white/10 hover:border-white/50"
              >
                Conheça Nossos Serviços
              </Button>
            </a>
          </div>

          {/* Estatísticas */}
          <div
            className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16 animate-fade-in"
            style={{ animationDelay: "1.5s" }}
          >
            <div className="text-center">
              <div className="text-4xl font-bold text-accent mb-2">8+</div>
              <div className="text-white/80">Setores de Atuação</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-accent mb-2">3</div>
              <div className="text-white/80">Modalidades de Transporte</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-accent mb-2">24/7</div>
              <div className="text-white/80">Suporte ao Cliente</div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicador */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white/70 rounded-full mt-2"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
