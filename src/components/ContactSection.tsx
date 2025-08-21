import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Phone, Mail, MapPin, Clock, MessageSquare } from "lucide-react";

export const ContactSection = () => {
  return (
    <section className="py-20 bg-gradient-primary text-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Recupere Seus Créditos Agora
          </h2>
          <p className="text-xl text-white/90 max-w-3xl mx-auto">
            Entre em contato e descubra como podemos recuperar seus créditos em aberto. 
            Atendimento nacional com foco em resultados.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <Card className="shadow-elegant">
            <CardHeader>
              <CardTitle className="text-primary text-xl">
                Solicitar Análise Gratuita
              </CardTitle>
              <p className="text-muted-foreground">
                Preencha o formulário e receba uma análise inicial do seu caso sem compromisso.
              </p>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input placeholder="Nome completo" className="bg-white" />
                <Input placeholder="E-mail" type="email" className="bg-white" />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input placeholder="Telefone/WhatsApp" className="bg-white" />
                <Input placeholder="Empresa/CPF" className="bg-white" />
              </div>
              <Textarea 
                placeholder="Descreva brevemente seu caso: valores em aberto, tipo de crédito, tentativas anteriores..."
                rows={4}
                className="bg-white"
              />
              <Button size="lg" variant="hero" className="w-full">
                <MessageSquare className="w-5 h-5" />
                Enviar Solicitação
              </Button>
              <p className="text-xs text-muted-foreground text-center">
                Resposta em até 24 horas úteis. Seus dados estão protegidos pelo sigilo profissional.
              </p>
            </CardContent>
          </Card>

          {/* Contact Info */}
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-bold mb-6">Informações de Contato</h3>
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-secondary rounded-full flex items-center justify-center flex-shrink-0">
                    <Phone className="w-6 h-6 text-secondary-foreground" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Telefone & WhatsApp</h4>
                    <p className="text-white/90">(34) 3332-8000</p>
                    <p className="text-sm text-white/70">Atendimento de segunda à sexta, 8h às 18h</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-secondary rounded-full flex items-center justify-center flex-shrink-0">
                    <Mail className="w-6 h-6 text-secondary-foreground" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">E-mail</h4>
                    <p className="text-white/90">gustavo@gustavopeixoto.com</p>
                    <p className="text-sm text-white/70">Resposta em até 24h</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-secondary rounded-full flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6 text-secondary-foreground" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Escritório</h4>
                    <p className="text-white/90">
                      Rua Porto Velho, nº 369<br />
                      Bairro Santa Marta<br />
                      Uberaba/MG - CEP: 38061-320
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Emergency Contact */}
            <Card className="bg-secondary text-secondary-foreground shadow-glow">
              <CardContent className="p-6">
                <div className="flex items-center space-x-3 mb-4">
                  <Clock className="w-6 h-6" />
                  <h4 className="font-bold">Casos Urgentes</h4>
                </div>
                <p className="mb-4">
                  Para situações que requerem ação imediata, entre em contato via WhatsApp ou ligue diretamente.
                </p>
                <Button variant="outline" size="sm" className="border-secondary-foreground text-secondary-foreground hover:bg-secondary-foreground hover:text-secondary">
                  WhatsApp: (34) 3332-8000
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};