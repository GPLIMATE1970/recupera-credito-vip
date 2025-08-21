import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { Scale, Mail, Phone, MapPin, Instagram, Linkedin } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="bg-primary text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-secondary rounded-full flex items-center justify-center">
                <Scale className="w-6 h-6 text-secondary-foreground" />
              </div>
              <div>
                <h3 className="text-xl font-bold">Gustavo Peixoto</h3>
                <p className="text-white/80 text-sm">Advogado Especialista</p>
              </div>
            </div>
            <p className="text-white/80 text-sm">
              Especialista em recuperação de créditos judiciais com atendimento nacional. 
              Mentorado pelo Professor José de Andrade.
            </p>
            <div className="flex items-center space-x-2">
              <Badge variant="outline" className="text-secondary border-secondary">
                OAB/MG
              </Badge>
              <Badge variant="outline" className="text-secondary border-secondary">
                Engenheiro Agrícola
              </Badge>
            </div>
          </div>

          {/* Services */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold">Especialidades</h4>
            <ul className="space-y-2 text-white/80 text-sm">
              <li>Recuperação de Créditos Judiciais</li>
              <li>Execução de Títulos</li>
              <li>Cobrança Empresarial</li>
              <li>Direito do Agronegócio</li>
              <li>Honorários Advocatícios</li>
              <li>Consultoria Preventiva</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold">Contato</h4>
            <div className="space-y-3 text-white/80 text-sm">
              <div className="flex items-center space-x-2">
                <Phone className="w-4 h-4" />
                <span>(34) 3332-8000</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="w-4 h-4" />
                <span>gustavo@gustavopeixoto.com</span>
              </div>
              <div className="flex items-start space-x-2">
                <MapPin className="w-4 h-4 mt-1" />
                <div>
                  <p>Rua Porto Velho, nº 369</p>
                  <p>Bairro Santa Marta</p>
                  <p>Uberaba/MG - CEP: 38061-320</p>
                </div>
              </div>
            </div>
          </div>

          {/* Social & Stats */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold">Redes Sociais</h4>
            <div className="flex space-x-3">
              <a 
                href="https://instagram.com/gustavo_peixoto.adv" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-secondary hover:text-secondary-foreground transition-colors"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a 
                href="#" 
                className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-secondary hover:text-secondary-foreground transition-colors"
              >
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
            
            <div className="bg-white/10 rounded-lg p-4 space-y-2">
              <h5 className="font-semibold text-secondary">Resultados 2024</h5>
              <p className="text-2xl font-bold">R$ 2.438.258</p>
              <p className="text-xs text-white/80">Total recuperado até agora</p>
            </div>
          </div>
        </div>

        <Separator className="my-8 bg-white/20" />

        <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0 text-white/80 text-sm">
          <p>
            &copy; 2024 Gustavo Peixoto Lima - Advogado. Todos os direitos reservados.
          </p>
          <div className="flex space-x-6">
            <a href="#" className="hover:text-secondary transition-colors">
              Política de Privacidade
            </a>
            <a href="#" className="hover:text-secondary transition-colors">
              Termos de Uso
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};