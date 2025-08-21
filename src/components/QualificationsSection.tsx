import { GraduationCap, Users, MapPin, CheckCircle } from "lucide-react";

export const QualificationsSection = () => {
  const qualifications = [
    {
      icon: CheckCircle,
      title: "OAB/MG 134.800 | OAB/SP 344.669-S",
      description: "Atuação Nacional: GO, SP, MG, RS, DF, MT, PR"
    },
    {
      icon: GraduationCap,
      title: "Direito Processual Civil",
      description: "Especialização em execução e recuperação de créditos"
    },
    {
      icon: Users,
      title: "Dupla Mentoria",
      description: "José de Andrade e Alessandro Meliso (ex-juízes)"
    },
    {
      icon: GraduationCap,
      title: "Dupla Formação",
      description: "Direito (2011) + Engenharia Agrícola (1993)"
    }
  ];

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Qualificações e Experiência
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Mais de 30 anos de experiência combinada em agronegócio e advocacia
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {qualifications.map((qualification, index) => {
            const Icon = qualification.icon;
            return (
              <div 
                key={index}
                className="bg-card p-8 rounded-lg shadow-card border border-border hover:shadow-elegant transition-all duration-300 text-center"
              >
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-3">
                  {qualification.title}
                </h3>
                <p className="text-muted-foreground">
                  {qualification.description}
                </p>
              </div>
            );
          })}
        </div>

        <div className="text-center mt-16">
          <div className="max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold text-foreground mb-4">
              Para Quem é Este Serviço
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-primary/5 p-6 rounded-lg border border-primary/10">
                <h4 className="text-lg font-semibold text-primary mb-4">EMPRESAS</h4>
                <ul className="text-left text-muted-foreground space-y-2">
                  <li>• Empresas com carteira de inadimplentes</li>
                  <li>• Cooperativas de crédito</li>
                  <li>• Agroindústrias</li>
                  <li>• Fornecedores com clientes inadimplentes</li>
                  <li>• Prestadores de serviços não pagos</li>
                </ul>
              </div>
              <div className="bg-secondary/5 p-6 rounded-lg border border-secondary/10">
                <h4 className="text-lg font-semibold text-secondary-foreground mb-4">ADVOGADOS</h4>
                <ul className="text-left text-muted-foreground space-y-2">
                  <li>• Advogados com execuções travadas</li>
                  <li>• Colegas que não conseguem localizar bens</li>
                  <li>• Profissionais que não receberam honorários</li>
                  <li>• Escritórios que querem aumentar efetividade</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};