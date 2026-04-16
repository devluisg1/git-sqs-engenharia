import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";
import { trackFormStart, trackFormSubmit, trackFormFieldInteraction, trackWhatsAppClick } from "@/lib/gtm";
import { z } from "zod";

const formSchema = z.object({
  name: z.string().trim().min(1, "Nome é obrigatório").max(100, "Nome muito longo"),
  email: z.string().trim().email("Email inválido").max(255, "Email muito longo"),
  phone: z.string().trim().min(1, "Telefone é obrigatório").max(20, "Telefone muito longo"),
  hasProject: z.enum(["sim", "nao"])
});

interface ProposalFormModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const ProposalFormModal = ({ open, onOpenChange }: ProposalFormModalProps) => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    hasProject: "sim"
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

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

    trackFormSubmit("hero_form_variant", formData.hasProject);

    if (formData.hasProject === "nao") {
      trackWhatsAppClick("hero_form_redirect_variant");
      window.open("https://api.whatsapp.com/send/?phone=5561999975506&text=Ol%C3%A1%20gostaria%20de%20reformar%20meu%20im%C3%B3vel%20mas%20n%C3%A3o%20tenho%20um%20projeto,%20como%20devo%20seguir?", "_blank");
      onOpenChange(false);
      return;
    }

    setIsSubmitting(true);

    try {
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
          source: "landing_page_variant"
        }),
      });

      if (!response.ok) {
        throw new Error("Erro ao enviar formulário");
      }

      toast({
        title: "Solicitação enviada!",
        description: "Entraremos em contato em breve."
      });

      onOpenChange(false);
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

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg p-0 overflow-hidden">
        <div className="relative bg-card p-6 md:p-8">
          <div className="hidden sm:block absolute top-0 right-0 w-16 h-16 border-t-2 border-r-2 border-primary/20 rounded-tr-lg" />
          <div className="hidden sm:block absolute bottom-0 left-0 w-16 h-16 border-b-2 border-l-2 border-primary/20 rounded-bl-lg" />
          
          <DialogHeader className="mb-6">
            <DialogTitle className="text-xl md:text-2xl font-display font-bold text-foreground text-center">
              Proposta Comercial
            </DialogTitle>
            <p className="text-sm text-muted-foreground text-center mt-2">
              Resposta em até 1 hora (horário comercial)
            </p>
          </DialogHeader>

          <form onSubmit={handleSubmit} className="space-y-4" onClick={() => trackFormStart("hero_form_variant")}>
            <div className="space-y-2">
              <Label htmlFor="modal-name" className="text-sm font-semibold">Nome Completo</Label>
              <Input 
                id="modal-name" 
                placeholder="Seu nome" 
                value={formData.name} 
                onChange={e => setFormData({ ...formData, name: e.target.value })} 
                onFocus={() => handleFieldFocus("name")} 
                required 
                className="h-12 border-2 focus:border-primary transition-colors" 
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="modal-email" className="text-sm font-semibold">E-mail</Label>
              <Input 
                id="modal-email" 
                type="email" 
                placeholder="seu@email.com" 
                value={formData.email} 
                onChange={e => setFormData({ ...formData, email: e.target.value })} 
                onFocus={() => handleFieldFocus("email")} 
                required 
                className="h-12 border-2 focus:border-primary transition-colors" 
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="modal-phone" className="text-sm font-semibold">Telefone/WhatsApp</Label>
              <Input 
                id="modal-phone" 
                type="tel" 
                placeholder="(61) 99997-5506" 
                value={formData.phone} 
                onChange={e => setFormData({ ...formData, phone: e.target.value })} 
                onFocus={() => handleFieldFocus("phone")} 
                required 
                className="h-12 border-2 focus:border-primary transition-colors" 
              />
            </div>

            <div className="space-y-3">
              <Label className="text-sm font-semibold">Você já tem o Projeto Arquitetônico?</Label>
              <RadioGroup 
                value={formData.hasProject} 
                onValueChange={value => setFormData({ ...formData, hasProject: value })} 
                className="space-y-3"
              >
                <div className="flex items-center space-x-3 p-3 border-2 border-border rounded-xl hover:border-primary/30 transition-colors cursor-pointer">
                  <RadioGroupItem value="sim" id="modal-sim" />
                  <Label htmlFor="modal-sim" className="font-normal cursor-pointer flex-1">
                    Sim, está pronto
                  </Label>
                </div>
                <div className="flex items-center space-x-3 p-3 border-2 border-border rounded-xl hover:border-primary/30 transition-colors cursor-pointer">
                  <RadioGroupItem value="nao" id="modal-nao" />
                  <Label htmlFor="modal-nao" className="font-normal cursor-pointer flex-1">
                    Não, estou em fase de contratação
                  </Label>
                </div>
              </RadioGroup>
            </div>

            <Button 
              type="submit" 
              size="lg" 
              disabled={isSubmitting} 
              className="w-full h-14 text-base font-bold bg-primary hover:bg-primary/90 transition-all duration-300 hover:scale-[1.02] hover:shadow-[var(--shadow-premium)] uppercase tracking-wide disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting ? "Enviando..." : "Solicitar Proposta"}
            </Button>
          </form>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default ProposalFormModal;
