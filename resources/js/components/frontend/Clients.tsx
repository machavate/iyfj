import { Building2, Factory, Store, Truck } from "lucide-react";

const Clients = () => {
  const clientTypes = [
    {
      icon: Building2,
      title: "Grandes Corporações",
      description: "Multinacionais e empresas de grande porte",
      count: "50+"
    },
    {
      icon: Factory,
      title: "Indústrias",
      description: "Setor manufatureiro e industrial",
      count: "80+"
    },
    {
      icon: Store,
      title: "Comércio",
      description: "Varejistas e distribuidores",
      count: "120+"
    },
    {
      icon: Truck,
      title: "Logística",
      description: "Empresas de transporte e logística",
      count: "60+"
    }
  ];

  const partnerships = [
    "Parceria estratégica com principais portos do Brasil",
    "Rede global de agentes especializados",
    "Acordos preferenciais com companhias aéreas",
    "Parcerias com despachantes aduaneiros certificados",
    "Convênios com seguradoras internacionais",
    "Rede de armazenagem e distribuição"
  ];

  return (
    <section id="clientes" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-4xl font-bold text-corporate-navy mb-6">
            Clientes e <span className="text-corporate-blue">Parceiros</span>
          </h2>
          <p className="text-xl text-corporate-gray max-w-3xl mx-auto">
            Atendemos empresas de diversos segmentos e mantemos parcerias estratégicas 
            que garantem soluções completas e eficientes.
          </p>
        </div>

        {/* Client Types */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {clientTypes.map((client, index) => (
            <div key={index} className="text-center group hover:scale-105 transition-transform duration-300">
              <div className="w-20 h-20 mx-auto mb-6 bg-gradient-hero rounded-full flex items-center justify-center shadow-corporate group-hover:shadow-gold transition-all duration-300">
                <client.icon className="h-10 w-10 text-white" />
              </div>
              <div className="mb-3">
                <span className="text-3xl font-bold text-corporate-blue">{client.count}</span>
              </div>
              <h3 className="text-xl font-semibold text-corporate-navy mb-2">
                {client.title}
              </h3>
              <p className="text-corporate-gray">
                {client.description}
              </p>
            </div>
          ))}
        </div>

        {/* Partnerships */}
        <div className="bg-gradient-subtle rounded-2xl p-8 md:p-12">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-3xl font-bold text-corporate-navy mb-6">
                Nossa Rede de Parceiros
              </h3>
              <p className="text-lg text-corporate-gray mb-8 leading-relaxed">
                Mantemos parcerias estratégicas com organizações de renome mundial, 
                garantindo que nossos clientes tenham acesso às melhores soluções 
                e condições do mercado.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-white p-4 rounded-lg shadow-subtle">
                  <h4 className="font-semibold text-corporate-navy mb-2">Cobertura Global</h4>
                  <p className="text-sm text-corporate-gray">50+ países atendidos</p>
                </div>
                <div className="bg-white p-4 rounded-lg shadow-subtle">
                  <h4 className="font-semibold text-corporate-navy mb-2">Certificações</h4>
                  <p className="text-sm text-corporate-gray">ISO 9001, OEA, IATA</p>
                </div>
              </div>
            </div>

            <div>
              <h4 className="text-xl font-semibold text-corporate-navy mb-6">
                Principais Parcerias
              </h4>
              <ul className="space-y-4">
                {partnerships.map((partnership, index) => (
                  <li key={index} className="flex items-start">
                    <div className="w-2 h-2 bg-corporate-gold rounded-full mt-2 mr-4 flex-shrink-0"></div>
                    <span className="text-corporate-gray">{partnership}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
        {/* Partner Logos */}
        <div className="scroll-animate">
        <h3 className="text-3xl font-bold text-center text-primary mb-12">
          Nossos Parceiros Globais
        </h3>
        <div className="bg-surface/50 rounded-2xl p-12  border-border/50">
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8 items-center opacity-60">
            {[
              { src: "/qatar.png", alt: "qatar" },
              { src: "/lam.jpg", alt: "lam" },
              { src: "/granasso.png", alt: "granasso" },
              { src: "/airlink.png", alt: "airlink" },
              { src: "/agatha.png", alt: "agatha" },
              { src: "/Manica.png", alt: "manica" }
              ].map((logo, index) => (
             <div
              key={index}
              className="bg-muted/30 rounded-lg h-16 flex items-center justify-center group hover:bg-muted/50 transition-colors duration-300"
             >
             <img
            src={logo.src}
            alt={logo.alt}
            className="max-h-12 object-contain group-hover:scale-105 transition-transform duration-300"
            />
             </div>
           ))}
       </div>

    <div className="text-center mt-8">
      {/*<p className="text-muted-foreground">
        Trabalhamos com parceiros confiáveis em todo o mundo para garantir
        as melhores soluções para nossos clientes.
      </p>*/}
    </div>
  </div>
</div>


        {/* Call to Action */}
        <div className="text-center mt-16">
          <div className="bg-gradient-hero rounded-2xl p-8 md:p-12 text-white">
            <h3 className="text-2xl md:text-3xl font-bold mb-4">
              Junte-se aos Nossos Clientes Satisfeitos
            </h3>
            <p className="text-lg text-white/90 mb-6 max-w-2xl mx-auto">
              Descubra como podemos ajudar sua empresa a alcançar novos mercados 
              com nossas soluções personalizadas.
            </p>
            <a href="tel:+258879666340">
            <button className="bg-corporate-gold hover:bg-corporate-gold-dark text-corporate-navy px-8 py-4 rounded-lg font-semibold transition-all duration-300 hover:shadow-gold">
              Solicitar Proposta
            </button>
           </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Clients;