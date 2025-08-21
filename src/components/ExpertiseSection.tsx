import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle, Briefcase, GraduationCap, Users, Target } from "lucide-react";

export const ExpertiseSection = () => {
  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <Badge variant="outline" className="mb-4 text-primary border-primary">
            Especialização e Experiência
          </Badge>
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Por que Escolher Gustavo Peixoto Lima?
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Combinando expertise jurídica com conhecimento técnico do agronegócio, 
            oferecemos soluções completas para recuperação de créditos judiciais.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Mentoria José de Andrade */}
          <Card className="shadow-card hover:shadow-elegant transition-all duration-300 group">
            <CardContent className="p-8 text-center">
              <div className="w-16 h-16 bg-primary-lighter rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                <GraduationCap className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-4">Mentoria Exclusiva</h3>
              <p className="text-muted-foreground mb-4">
                Mentorado pelo renomado Professor José de Andrade, referência nacional em recuperação de créditos judiciais.
              </p>
              <div className="flex items-center justify-center text-primary font-medium">
                <CheckCircle className="w-4 h-4 mr-2" />
                Metodologia Comprovada
              </div>
            </CardContent>
          </Card>

          {/* Experiência Agronegócio */}
          <Card className="shadow-card hover:shadow-elegant transition-all duration-300 group">
            <CardContent className="p-8 text-center">
              <div className="w-16 h-16 bg-secondary-light rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                <Briefcase className="w-8 h-8 text-secondary" />
              </div>
              <h3 className="text-xl font-semibold mb-4">Engenheiro Agrícola</h3>
              <p className="text-muted-foreground mb-4">
                Formação técnica única que permite compreender profundamente os negócios do agronegócio e suas particularidades.
              </p>
              <div className="flex items-center justify-center text-secondary font-medium">
                <CheckCircle className="w-4 h-4 mr-2" />
                Visão Técnica Especializada
              </div>
            </CardContent>
          </Card>

          {/* Experiência Prática */}
          <Card className="shadow-card hover:shadow-elegant transition-all duration-300 group">
            <CardContent className="p-8 text-center">
              <div className="w-16 h-16 bg-primary-lighter rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                <Target className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-4">Resultados Comprovados</h3>
              <p className="text-muted-foreground mb-4">
                Mais de 1.000 processos administrados com foco em resultados efetivos e recuperação máxima dos valores.
              </p>
              <div className="flex items-center justify-center text-primary font-medium">
                <CheckCircle className="w-4 h-4 mr-2" />
                Track Record Sólido
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Diferenciais */}
        <div className="mt-16 bg-gradient-primary rounded-2xl p-8 md:p-12 text-white">
          <div className="text-center mb-12">
            <h3 className="text-2xl md:text-3xl font-bold mb-4">Diferenciais Únicos</h3>
            <p className="text-white/90 text-lg">
              O que nos torna diferentes no mercado de recuperação de créditos
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="flex items-start space-x-4">
              <div className="w-8 h-8 bg-secondary rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                <CheckCircle className="w-5 h-5 text-secondary-foreground" />
              </div>
              <div>
                <h4 className="font-semibold mb-2">Atendimento Nacional</h4>
                <p className="text-white/90">
                  Atuação em todo território brasileiro, com expertise local e conhecimento das particularidades regionais.
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="w-8 h-8 bg-secondary rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                <CheckCircle className="w-5 h-5 text-secondary-foreground" />
              </div>
              <div>
                <h4 className="font-semibold mb-2">Especialização Setorial</h4>
                <p className="text-white/90">
                  Conhecimento profundo do agronegócio e suas especificidades legais e comerciais.
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="w-8 h-8 bg-secondary rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                <CheckCircle className="w-5 h-5 text-secondary-foreground" />
              </div>
              <div>
                <h4 className="font-semibold mb-2">Metodologia Testada</h4>
                <p className="text-white/90">
                  Aplicação de metodologia comprovada desenvolvida pelo Professor José de Andrade.
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="w-8 h-8 bg-secondary rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                <CheckCircle className="w-5 h-5 text-secondary-foreground" />
              </div>
              <div>
                <h4 className="font-semibold mb-2">Acompanhamento Personalizado</h4>
                <p className="text-white/90">
                  Cada cliente recebe atenção individual e estratégia personalizada para seu caso.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};