import { MapPin } from "lucide-react";

export const StatesSection = () => {
  const states = [
    {
      emoji: "🏛️",
      name: "Goiás",
      description: "Capital do Agronegócio"
    },
    {
      emoji: "🏙️", 
      name: "São Paulo",
      description: "Centro Financeiro"
    },
    {
      emoji: "⛰️",
      name: "Minas Gerais", 
      description: "Tradição Jurídica"
    },
    {
      emoji: "🌾",
      name: "Rio Grande do Sul",
      description: "Polo Agropecuário"
    },
    {
      emoji: "🏛️",
      name: "Distrito Federal",
      description: "Capital Federal"
    },
    {
      emoji: "🌿",
      name: "Mato Grosso",
      description: "Fronteira Agrícola"
    },
    {
      emoji: "🌲",
      name: "Paraná",
      description: "Cooperativismo"
    }
  ];

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Atuação em Todo o Território Nacional
          </h2>
          <p className="text-xl text-muted-foreground">
            Processos ativos nos principais estados do Brasil
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {states.map((state, index) => (
            <div 
              key={index}
              className="bg-card p-6 rounded-lg shadow-card border border-border hover:shadow-elegant transition-all duration-300 text-center group"
            >
              <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">
                {state.emoji}
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">
                {state.name}
              </h3>
              <p className="text-muted-foreground text-sm">
                {state.description}
              </p>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <div className="inline-flex items-center gap-2 bg-primary/10 px-6 py-3 rounded-full border border-primary/20">
            <MapPin className="w-5 h-5 text-primary" />
            <span className="text-primary font-medium">Cobertura Nacional Completa</span>
          </div>
        </div>
      </div>
    </section>
  );
};