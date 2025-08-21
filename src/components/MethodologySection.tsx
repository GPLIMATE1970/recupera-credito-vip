import { Search, Hammer, Phone, CheckCircle } from "lucide-react";

export const MethodologySection = () => {
  const steps = [
    {
      letter: "P",
      icon: Search,
      title: "PROSPECTAR",
      description: "Técnicas avançadas de investigação patrimonial e localização de bens"
    },
    {
      letter: "P", 
      icon: Hammer,
      title: "PENHORAR",
      description: "Estratégias eficazes para constrição judicial de ativos"
    },
    {
      letter: "C",
      icon: Phone,
      title: "COBRAR",
      description: "Negociação assertiva e recuperação extrajudicial"
    },
    {
      letter: "R",
      icon: CheckCircle,
      title: "RECEBER",
      description: "Conversão efetiva de créditos em valores recuperados"
    }
  ];

  return (
    <section className="py-20 bg-gradient-primary">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            A Metodologia PPCR que Transforma Execuções em Resultados
          </h2>
          <p className="text-xl text-white/90 max-w-3xl mx-auto">
            Sistema desenvolvido pelos maiores especialistas em execução civil do Brasil
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <div 
                key={index}
                className="bg-white/10 backdrop-blur-sm p-6 rounded-lg border border-white/20 hover:bg-white/20 transition-all duration-300 text-center"
              >
                <div className="w-16 h-16 bg-secondary rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-secondary-foreground">
                    {step.letter}
                  </span>
                </div>
                <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-white mb-3">
                  {step.title}
                </h3>
                <p className="text-white/80 text-sm">
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>

        <div className="text-center mt-12">
          <div className="inline-flex items-center gap-2 bg-secondary/20 backdrop-blur-sm px-6 py-3 rounded-full border border-secondary/30">
            <CheckCircle className="w-5 h-5 text-secondary" />
            <span className="text-white font-medium">100% Metodologia Comprovada</span>
          </div>
        </div>
      </div>
    </section>
  );
};