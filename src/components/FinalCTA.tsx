import { Button } from "@/components/ui/button";
import { ArrowRight, Phone } from "lucide-react";
import { trackButtonClick, trackWhatsAppClick } from "@/lib/gtm";
import constructionSite from "@/assets/luxury-living-room.jpg";
const FinalCTA = () => {
  const handleCTAClick = () => {
    trackButtonClick("solicitar_orcamento", "final_cta");
    const heroForm = document.querySelector("#hero-section");
    heroForm?.scrollIntoView({
      behavior: "smooth"
    });
  };
  return <section className="relative py-20 md:py-32 overflow-hidden bg-background">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img src={constructionSite} alt="Construction site" className="w-full h-full object-cover opacity-15" />
        <div className="absolute inset-0 bg-gradient-to-b from-background/95 via-background/90 to-background/95" />
      </div>

      {/* Engineering Grid */}
      <div className="absolute inset-0 engineering-grid opacity-20 z-[1]" />
      
      {/* Gradient Overlays */}
      <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-transparent via-primary/30 to-transparent z-[2]" />
      <div className="absolute bottom-0 left-0 w-full h-2 bg-gradient-to-r from-transparent via-primary/30 to-transparent z-[2]" />

      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <div className="max-w-5xl mx-auto">

          {/* Content */}
          <div className="text-center space-y-8" style={{
          animation: "fade-up 0.8s ease-out forwards",
          animationDelay: "0.2s",
          opacity: 0
        }}>
            <div className="space-y-6">
              <div className="inline-block">
                <div className="text-xs font-bold tracking-[0.3em] text-primary mb-4 uppercase">
                  Comece Agora
                </div>
              </div>
              
              <h2 className="text-[2rem] sm:text-3xl md:text-4xl lg:text-6xl font-display font-bold text-foreground leading-tight break-words px-2">
                Sua Próxima Reforma com o
                <span className="block text-primary mt-2">Mais Alto Padrão</span>
              </h2>
              
              <div className="flex justify-center">
                <div className="h-1 w-24 bg-primary" />
              </div>
            </div>

            <p className="text-sm sm:text-base md:text-lg lg:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed break-words px-2">
              Não arrisque seu investimento e sua tranquilidade com a informalidade. Se você busca
              excelência na execução de seu projeto em Brasília, a SQS Engenharia é o seu parceiro
              ideal.
            </p>

            {/* CTA Buttons */}
            <div className="pt-8 space-y-4">
              <Button size="lg" onClick={handleCTAClick} className="h-14 md:h-16 px-6 sm:px-8 md:px-12 text-xs sm:text-sm md:text-base font-bold bg-primary hover:bg-primary/90 transition-all duration-300 hover:scale-105 hover:shadow-[var(--shadow-premium)] group uppercase tracking-wide w-full sm:w-auto">
                <span className="break-words">Solicite Seu Orçamento Detalhado</span>
                <ArrowRight className="ml-2 md:ml-3 w-4 h-4 md:w-5 md:h-5 group-hover:translate-x-2 transition-transform duration-300 flex-shrink-0" strokeWidth={2.5} />
              </Button>
              
              <div className="flex justify-center">
                <a href="https://wa.me/5561999975506?text=Olá! Gostaria de solicitar um orçamento para reforma." onClick={() => trackWhatsAppClick("final_cta")} className="inline-flex items-center justify-center gap-2 h-14 md:h-16 px-6 sm:px-8 md:px-12 text-xs sm:text-sm md:text-base font-bold border-2 border-primary text-primary hover:bg-primary/10 transition-all duration-300 hover:scale-105 rounded-lg uppercase tracking-wide">
                  <Phone className="w-4 h-4 md:w-5 md:h-5" />
                  Falar no WhatsApp
                </a>
              </div>
              
              
            </div>
          </div>
        </div>
      </div>
    </section>;
};
export default FinalCTA;