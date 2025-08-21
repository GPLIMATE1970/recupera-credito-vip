import { Button } from "@/components/ui/button";
import { ArrowRight, Award, Users, TrendingUp } from "lucide-react";
// Using uploaded professional photo
import courthouseBg from "@/assets/courthouse-bg.jpg";

export const HeroSection = () => {
  return (
    <section 
      className="relative min-h-screen flex items-center bg-gradient-hero overflow-hidden"
      style={{
        backgroundImage: `linear-gradient(135deg, rgba(33, 68, 145, 0.9) 0%, rgba(41, 84, 178, 0.9) 100%), url(${courthouseBg})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat'
      }}
    >
      <div className="absolute inset-0 bg-gradient-to-r from-primary/90 via-primary/70 to-transparent" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Content Side */}
          <div className="text-white space-y-8 animate-fade-in">
            <div className="space-y-4">
              {/* Logo */}
              <div className="mb-6">
                <img 
                  src="/lovable-uploads/681bf568-dabd-471f-8b82-8f946ff160fd.png"
                  alt="GP Advogados Associados"
                  className="h-16 w-auto"
                />
              </div>
              
              <div className="flex items-center gap-2 text-secondary font-medium">
                <Award className="w-5 h-5" />
                <span>Mentorado pelo Professor José de Andrade</span>
              </div>
              
              <h1 className="text-4xl md:text-6xl font-bold leading-tight">
                Recupere Seus
                <span className="block text-secondary">Créditos Judiciais</span>
              </h1>
              
              <p className="text-xl text-white/90 max-w-2xl">
                Especialista em recuperação de créditos com mais de <strong className="text-secondary">1.474 processos</strong> administrados. 
                Em 2024 já foram recuperados <strong className="text-secondary">R$ 2.438.258,00</strong> para nossos clientes.
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-secondary">1.474</div>
                <div className="text-sm text-white/80">Processos Administrados</div>
                <div className="text-xs text-white/60">Fonte: Escavador</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-secondary">29+</div>
                <div className="text-sm text-white/80">Anos de Experiência</div>
                <div className="text-xs text-white/60">14 agronegócio + 15 advocacia</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-secondary">7+</div>
                <div className="text-sm text-white/80">Estados de Atuação</div>
                <div className="text-xs text-white/60">Território Nacional</div>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" variant="cta" className="group">
                Recuperar Meus Créditos
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button size="lg" variant="elegant">
                <Users className="w-5 h-5" />
                Falar com Especialista
              </Button>
            </div>
          </div>

          {/* Image Side */}
          <div className="relative animate-slide-in">
            <div className="relative">
              <img 
                src="/lovable-uploads/89a37cb6-2aec-414e-8662-5351aa65c32e.png"
                alt="Gustavo Peixoto Lima - Advogado Especialista em Recuperação de Créditos"
                className="rounded-lg shadow-elegant w-full max-w-md mx-auto"
              />
              <div className="absolute -bottom-6 -right-6 bg-secondary text-secondary-foreground p-4 rounded-lg shadow-glow">
                <TrendingUp className="w-8 h-8 mb-2" />
                <div className="text-sm font-semibold">98% de Sucesso</div>
                <div className="text-xs">em Recuperações</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};