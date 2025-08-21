import { AlertTriangle, Search, Gavel, DollarSign } from "lucide-react";

export const ProblemsSection = () => {
  const problems = [
    {
      icon: DollarSign,
      title: "Créditos Inadimplidos",
      description: "Valores em aberto há anos sem perspectiva de recebimento"
    },
    {
      icon: Search,
      title: "Dificuldade em Localizar Bens", 
      description: "Impossibilidade de encontrar patrimônio do devedor"
    },
    {
      icon: Gavel,
      title: "Execuções Travadas",
      description: "Processos que 'andam' mas não levam a lugar algum"
    },
    {
      icon: AlertTriangle,
      title: "Honorários Não Pagos",
      description: "Advogados que não conseguem receber seus próprios honorários"
    }
  ];

  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Você está perdendo dinheiro que é seu por direito?
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Milhares de empresas e advogados enfrentam os mesmos desafios na recuperação de créditos
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {problems.map((problem, index) => {
            const Icon = problem.icon;
            return (
              <div 
                key={index}
                className="bg-card p-6 rounded-lg shadow-card border border-border hover:shadow-elegant transition-all duration-300"
              >
                <div className="w-12 h-12 bg-destructive/10 rounded-lg flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6 text-destructive" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-3">
                  {problem.title}
                </h3>
                <p className="text-muted-foreground text-sm">
                  {problem.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};