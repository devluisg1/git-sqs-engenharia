import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Building2, UserCheck, Phone } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { trackFormStart, trackFormSubmit, trackFormFieldInteraction, trackWhatsAppClick, trackButtonClick } from "@/lib/gtm";
import { z } from "zod";
import brasiliaAerial from "@/assets/brasilia-aerial.jpg";
import blueprintPattern from "@/assets/blueprint-pattern.png";

const formSchema = z.object({
  name: z.string().trim().min(1, "Nome é obrigatório").max(100, "Nome muito longo"),
  email: z.string().trim().email("Email inválido").max(255, "Email muito longo"),
  phone: z.string().trim().min(1, "Telefone é obrigatório").max(20, "Telefone muito longo"),
  hasProject: z.enum(["sim", "nao"])
});
const Hero = () => {
  const navigate = useNavigate();
  const {
    toast
  } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    hasProject: "sim"
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validação com zod
    const validation = formSchema.safeParse(formData);
    if (!validation.success) {
      const firstError = validation.error.errors[0];
      toast({
        title: "Erro de validação",
        description: firstError.message,
        variant: "destructive"
      });
      return;
    }

    // Track form submission
    trackFormSubmit("hero_form", formData.hasProject);

    // Se não tem projeto, redireciona para WhatsApp
    if (formData.hasProject === "nao") {
      trackWhatsAppClick("hero_form_redirect");
      window.open("https://api.whatsapp.com/send/?phone=5561999975506&text=Ol%C3%A1%20gostaria%20de%20reformar%20meu%20im%C3%B3vel%20mas%20n%C3%A3o%20tenho%20um%20projeto,%20como%20devo%20seguir?", "_blank");
      return;
    }

    setIsSubmitting(true);

    try {
      // Enviar dados para o webhook
      const response = await fetch("https://agentes-de-ia-v4-n8n.r4kaqt.easypanel.host/webhook/sqs-engenharia", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: formData.name.trim(),
          email: formData.email.trim(),
          phone: formData.phone.trim(),
          hasProject: formData.hasProject,
          timestamp: new Date().toISOString(),
          source: "landing_page"
        }),
      });

      if (!response.ok) {
        throw new Error("Erro ao enviar formulário");
      }

      // Mostrar toast de sucesso
      toast({
        title: "Solicitação enviada!",
        description: "Entraremos em contato em breve."
      });

      // Redirecionar para página de obrigado
      navigate("/obrigado");
    } catch (error) {
      console.error("Erro ao enviar formulário:", error);
      toast({
        title: "Erro ao enviar",
        description: "Ocorreu um erro ao enviar sua solicitação. Por favor, tente novamente.",
        variant: "destructive"
      });
    } finally {
      setIsSubmitting(false);
    }
  };
  const handleFieldFocus = (fieldName: string) => {
    trackFormFieldInteraction(fieldName);
  };
  return <section id="hero-section" className="relative min-h-screen flex items-start lg:items-center justify-center overflow-visible lg:overflow-hidden bg-background pt-2 md:pt-4">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img src={brasiliaAerial} alt="Vista aérea de Brasília" className="w-full h-full object-cover opacity-50" />
        <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/75 to-background" />
      </div>

      {/* Engineering Grid Background */}
      <div className="absolute inset-0 engineering-grid opacity-20 z-[1]" />

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 sm:px-6 py-16 md:py-24 lg:py-32">
        <div className="max-w-7xl mx-auto">


          {/* Grid Layout */}
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Left Column - Headlines */}
            <div className="text-center lg:text-left space-y-8">
              <div className="space-y-6 animate-fade-up" style={{
              animationDelay: "0.2s"
            }}>
                <div className="inline-block">
                  <div className="text-xs font-bold tracking-[0.3em] text-primary mb-4 uppercase">
                    Excelência em Brasília
                  </div>
                </div>
                <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-display font-bold leading-tight text-foreground break-words">
                  Reformas de
                  <span className="block text-primary mt-2">Alta Qualidade</span>
                </h1>
                <div className="h-1 w-24 bg-primary" />
                
              </div>

              <p className="text-base md:text-lg lg:text-xl text-muted-foreground leading-relaxed max-w-xl animate-fade-up break-words" style={{
              animationDelay: "0.4s"
            }}>
                Transformamos seu projeto arquitetônico em realidade dentro do <span className="font-semibold text-foreground">Prazo</span>, com{" "}
                <span className="font-semibold text-foreground">Qualidade comprovada</span> e{" "}
                <span className="font-semibold text-foreground">Custo Fixo</span> garantido por contrato
              </p>

              {/* Info Cards Grid 3x2 */}
              <div className="pt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-4xl animate-fade-up" style={{
              animationDelay: "0.6s"
            }}>
                {/* Card 1 - Clientes */}
                <div className="bg-card/50 border border-border rounded-xl p-4 hover:border-primary/30 transition-colors">
                  <div className="text-2xl sm:text-3xl font-display font-bold text-primary mb-1">+150</div>
                  <h3 className="text-sm text-muted-foreground">Clientes Satisfeitos</h3>
                </div>

                {/* Card 2 - Casacor */}
                <div className="bg-card/50 border border-border rounded-xl p-4 hover:border-primary/30 transition-colors">
                  <div className="text-lg sm:text-xl font-display font-bold text-primary mb-1">Casacor</div>
                  <h3 className="text-xs sm:text-sm text-muted-foreground">2023 / 2024 / 2025</h3>
                </div>

                {/* Card 3 - Google */}
                <div className="bg-card/50 border border-border rounded-xl p-4 hover:border-primary/30 transition-colors">
                  <div className="text-2xl sm:text-3xl font-display font-bold text-primary mb-1">4.9★</div>
                  <h3 className="text-sm text-muted-foreground">Google</h3>
                </div>

                {/* Card 4 - Obras */}
                <div className="bg-card/50 border border-border rounded-xl p-4 hover:border-primary/30 transition-colors">
                  <div className="text-2xl sm:text-3xl font-display font-bold text-primary mb-1">+120</div>
                  <h3 className="text-sm text-muted-foreground">Obras Concluídas</h3>
                </div>

                {/* Card 5 - Anos */}
                <div className="bg-card/50 border border-border rounded-xl p-4 hover:border-primary/30 transition-colors">
                  <div className="text-2xl sm:text-3xl font-display font-bold text-primary mb-1">7 Anos</div>
                  <h3 className="text-sm text-muted-foreground">Experiência em Alto Padrão</h3>
                </div>

                {/* Card 6 - Metragem */}
                <div className="bg-card/50 border border-border rounded-xl p-4 hover:border-primary/30 transition-colors">
                  <div className="text-2xl sm:text-3xl font-display font-bold text-primary mb-1">+13.000 m²</div>
                  <h3 className="text-sm text-muted-foreground">reformados</h3>
                </div>
              </div>
            </div>

            {/* Right Column - Form */}
            <div className="w-full max-w-md sm:max-w-lg mx-auto lg:mx-0 animate-scale-in" style={{
            animationDelay: "0.3s"
          }}>
              <div className="relative overflow-hidden bg-card border-2 border-border rounded-3xl p-6 md:p-10 shadow-[var(--shadow-luxury)] hover:shadow-[var(--shadow-hover)] transition-all duration-500 hover:border-primary/20">
                {/* Decorative Corner */}
                <div className="hidden sm:block absolute top-0 right-0 w-20 h-20 border-t-2 border-r-2 border-primary/20 rounded-tr-3xl" />
                <div className="hidden sm:block absolute bottom-0 left-0 w-20 h-20 border-b-2 border-l-2 border-primary/20 rounded-bl-3xl" />
                
                <div className="relative">
                  <div className="text-center mb-8">
                    <h2 className="text-xl md:text-2xl lg:text-3xl font-display font-bold text-foreground mb-3">
                      Proposta Comercial
                    </h2>
                    <p className="text-sm text-muted-foreground">Resposta em até 1 hora (horário comercial)</p>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-4 md:space-y-6" onClick={() => trackFormStart("hero_form")}>
                    <div className="space-y-2">
                      <Label htmlFor="name" className="text-sm font-semibold">Nome Completo</Label>
                      <Input id="name" placeholder="Seu nome" value={formData.name} onChange={e => setFormData({
                      ...formData,
                      name: e.target.value
                    })} onFocus={() => handleFieldFocus("name")} required className="h-12 border-2 focus:border-primary transition-colors" />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="email" className="text-sm font-semibold">E-mail</Label>
                      <Input id="email" type="email" placeholder="seu@email.com" value={formData.email} onChange={e => setFormData({
                      ...formData,
                      email: e.target.value
                    })} onFocus={() => handleFieldFocus("email")} required className="h-12 border-2 focus:border-primary transition-colors" />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="phone" className="text-sm font-semibold">Telefone/WhatsApp</Label>
                      <Input id="phone" type="tel" placeholder="(61) 99997-5506" value={formData.phone} onChange={e => setFormData({
                      ...formData,
                      phone: e.target.value
                    })} onFocus={() => handleFieldFocus("phone")} required className="h-12 border-2 focus:border-primary transition-colors" />
                    </div>

                    <div className="space-y-3">
                      <Label className="text-sm font-semibold">Você já tem o Projeto Arquitetônico?</Label>
                      <RadioGroup value={formData.hasProject} onValueChange={value => setFormData({
                      ...formData,
                      hasProject: value
                    })} className="space-y-3">
                        <div className="flex items-center space-x-3 p-3 border-2 border-border rounded-xl hover:border-primary/30 transition-colors cursor-pointer">
                          <RadioGroupItem value="sim" id="sim" />
                          <Label htmlFor="sim" className="font-normal cursor-pointer flex-1">
                            Sim, está pronto
                          </Label>
                        </div>
                        <div className="flex items-center space-x-3 p-3 border-2 border-border rounded-xl hover:border-primary/30 transition-colors cursor-pointer">
                          <RadioGroupItem value="nao" id="nao" />
                          <Label htmlFor="nao" className="font-normal cursor-pointer flex-1">
                            Não, estou em fase de contratação
                          </Label>
                        </div>
                      </RadioGroup>
                    </div>

                    <Button type="submit" size="lg" disabled={isSubmitting} className="w-full h-14 text-base font-bold bg-primary hover:bg-primary/90 transition-all duration-300 hover:scale-[1.02] hover:shadow-[var(--shadow-premium)] uppercase whitespace-normal break-words text-center tracking-normal md:tracking-wide disabled:opacity-50 disabled:cursor-not-allowed">
                      {isSubmitting ? "Enviando..." : "Solicitar Proposta"}
                    </Button>

                    
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>;
};
export default Hero;