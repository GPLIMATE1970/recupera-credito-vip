import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, Users, Award, Target } from "lucide-react";

export const StatsSection = () => {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <Badge variant="outline" className="mb-4 text-primary border-primary">
            Números que Comprovam nossa Excelência
          </Badge>
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-foreground">
            Resultados que Falam por Si
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Quando outros advogados não conseguem, nós recuperamos. 
            Veja os números que comprovam nossa expertise em recuperação de créditos.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {/* Main Stats */}
          <Card className="text-center shadow-card hover:shadow-elegant transition-all duration-300 group">
            <CardContent className="p-8">
              <div className="w-16 h-16 bg-secondary rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                <TrendingUp className="w-8 h-8 text-secondary-foreground" />
              </div>
              <div className="text-3xl font-bold text-secondary mb-2">R$ 2,4M+</div>
              <div className="text-sm text-muted-foreground">Recuperados em 2024</div>
            </CardContent>
          </Card>

          <Card className="text-center shadow-card hover:shadow-elegant transition-all duration-300 group">
            <CardContent className="p-8">
              <div className="w-16 h-16 bg-primary-lighter rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                <Target className="w-8 h-8 text-primary" />
              </div>
              <div className="text-3xl font-bold text-primary mb-2">1.000+</div>
              <div className="text-sm text-muted-foreground">Processos Administrados</div>
            </CardContent>
          </Card>

          <Card className="text-center shadow-card hover:shadow-elegant transition-all duration-300 group">
            <CardContent className="p-8">
              <div className="w-16 h-16 bg-secondary rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                <Award className="w-8 h-8 text-secondary-foreground" />
              </div>
              <div className="text-3xl font-bold text-secondary mb-2">98%</div>
              <div className="text-sm text-muted-foreground">Taxa de Sucesso</div>
            </CardContent>
          </Card>

          <Card className="text-center shadow-card hover:shadow-elegant transition-all duration-300 group">
            <CardContent className="p-8">
              <div className="w-16 h-16 bg-primary-lighter rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                <Users className="w-8 h-8 text-primary" />
              </div>
              <div className="text-3xl font-bold text-primary mb-2">Nacional</div>
              <div className="text-sm text-muted-foreground">Atendimento</div>
            </CardContent>
          </Card>
        </div>

        {/* Additional Stats */}
        <div className="bg-gradient-to-r from-primary/5 to-secondary/5 rounded-2xl p-8 md:p-12">
          <div className="text-center mb-8">
            <h3 className="text-2xl md:text-3xl font-bold mb-4 text-foreground">
              Para Empresas e Advogados que Já Tentaram de Tudo
            </h3>
            <p className="text-lg text-muted-foreground">
              Quando as tentativas convencionais falham, nossa metodologia especializada funciona
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-4xl font-bold text-primary mb-2">15+</div>
              <div className="text-muted-foreground">Anos de Experiência</div>
              <div className="text-sm text-muted-foreground mt-1">desde 2010</div>
            </div>

            <div className="text-center">
              <div className="text-4xl font-bold text-secondary mb-2">100%</div>
              <div className="text-muted-foreground">Casos Analisados</div>
              <div className="text-sm text-muted-foreground mt-1">avaliação gratuita</div>
            </div>

            <div className="text-center">
              <div className="text-4xl font-bold text-primary mb-2">24h</div>
              <div className="text-muted-foreground">Resposta Máxima</div>
              <div className="text-sm text-muted-foreground mt-1">atendimento ágil</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};