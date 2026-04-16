import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { CheckCircle2, Home, Instagram } from "lucide-react";

const ThankYou = () => {
  const navigate = useNavigate();

  useEffect(() => {
    // Scroll to top on mount
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="min-h-screen flex items-center justify-center bg-gradient-to-b from-background via-background to-primary/5 px-4">
      <div className="max-w-2xl w-full">
        <div className="text-center space-y-8 animate-fade-in">
          {/* Success Icon */}
          <div className="flex justify-center">
            <div className="relative">
              <div className="absolute inset-0 bg-primary/20 blur-3xl rounded-full" />
              <CheckCircle2 className="w-24 h-24 text-primary relative animate-scale-in" strokeWidth={1.5} />
            </div>
          </div>

          {/* Main Message */}
          <div className="space-y-4">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-display font-bold text-foreground">
              Obrigado!
            </h1>
            <p className="text-xl sm:text-2xl text-muted-foreground">
              Sua solicitação foi enviada com sucesso
            </p>
          </div>

          {/* Description */}
          <div className="bg-card border-2 border-border rounded-2xl p-8 shadow-[var(--shadow-luxury)] space-y-4">
            <p className="text-lg text-foreground/80 leading-relaxed">
              Recebemos seu pedido de orçamento e nossa equipe já está analisando as informações.
            </p>
            <p className="text-base text-muted-foreground">
              Responderemos em até <span className="font-bold text-primary">1 hora</span> (horário comercial) com os próximos passos.
            </p>
          </div>

          {/* Social Media / Portfolio */}
          <div className="bg-primary/5 border border-primary/20 rounded-xl p-6 space-y-4">
            <h3 className="font-semibold text-foreground text-lg">Conheça Nosso Trabalho</h3>
            <p className="text-muted-foreground text-sm">
              Acompanhe nossos projetos e novidades nas redes sociais
            </p>
            <div className="flex justify-center gap-4">
              <a
                href="https://www.instagram.com/sqs.engenharia/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-xl hover:bg-primary/90 transition-all duration-300 hover:scale-105"
              >
                <Instagram className="w-5 h-5" />
                <span className="font-semibold">@sqs.engenharia</span>
              </a>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <Button
              onClick={() => navigate("/")}
              size="lg"
              className="gap-2 bg-primary hover:bg-primary/90"
            >
              <Home className="w-5 h-5" />
              Voltar para Home
            </Button>
          </div>
        </div>
      </div>
    </main>
  );
};

export default ThankYou;
