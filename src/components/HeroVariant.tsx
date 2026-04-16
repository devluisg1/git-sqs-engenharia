import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import ProposalFormModal from "./ProposalFormModal";
import heroCarousel1 from "@/assets/hero-carousel-1.jpg";
import heroCarousel2 from "@/assets/hero-carousel-2.jpg";
import heroCarousel3 from "@/assets/hero-carousel-3.jpg";
import heroCarousel4 from "@/assets/hero-carousel-4.jpg";

const heroImages = [heroCarousel1, heroCarousel2, heroCarousel3, heroCarousel4];

const HeroVariant = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % heroImages.length);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <>
      <section id="hero-section" className="relative min-h-screen flex items-start lg:items-center justify-center overflow-visible lg:overflow-hidden bg-background pt-2 md:pt-4">
        {/* Background Image Carousel */}
        <div className="absolute inset-0 z-0">
          {heroImages.map((image, index) => (
            <img 
              key={index}
              src={image} 
              alt={`Reforma de alta qualidade ${index + 1}`}
              className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${
                index === currentImageIndex ? "opacity-100" : "opacity-0"
              }`}
            />
          ))}
          <div className="absolute inset-0 bg-gradient-to-r from-background/90 via-background/50 to-transparent" />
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
                <div className="space-y-6 animate-fade-up" style={{ animationDelay: "0.2s" }}>
                  <div className="inline-block">
                    <div className="text-xs font-bold tracking-[0.3em] text-primary mb-4 uppercase">
                      Excelência em Brasília
                    </div>
                  </div>

                  {/* Static Title */}
                  <h1 className="font-display font-bold leading-tight text-foreground">
                    <span className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl">Reformas</span>{" "}
                    <span className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl whitespace-nowrap">Residenciais e Comerciais</span>
                    <span className="block text-primary mt-2 text-2xl sm:text-3xl md:text-4xl lg:text-5xl">de Alta Qualidade</span>
                  </h1>

                  <div className="h-1 w-24 bg-primary" />
                </div>

                <p className="text-base md:text-lg lg:text-xl text-muted-foreground leading-relaxed max-w-xl animate-fade-up break-words" style={{ animationDelay: "0.4s" }}>
                  Transformamos seu projeto arquitetônico em realidade dentro do <span className="font-semibold text-foreground">Prazo</span>, com{" "}
                  <span className="font-semibold text-foreground">Qualidade comprovada</span> e{" "}
                  <span className="font-semibold text-foreground">Custo Fixo</span> garantido por contrato
                </p>

                {/* CTA Button */}
                <div className="animate-fade-up" style={{ animationDelay: "0.5s" }}>
                  <Button 
                    size="lg"
                    onClick={() => setIsModalOpen(true)}
                    className="h-14 px-8 text-base font-bold bg-primary hover:bg-primary/90 transition-all duration-300 hover:scale-[1.02] hover:shadow-[var(--shadow-premium)] uppercase tracking-wide"
                  >
                    Solicitar Proposta
                  </Button>
                </div>
              </div>

              {/* Right Column - Info Cards */}
              <div className="w-full max-w-md sm:max-w-lg mx-auto lg:mx-0 animate-scale-in" style={{ animationDelay: "0.3s" }}>
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-card/80 backdrop-blur-sm border border-border rounded-xl p-5 hover:border-primary/30 transition-colors">
                    <div className="text-3xl sm:text-4xl font-display font-bold text-primary mb-1">+150</div>
                    <h3 className="text-sm text-muted-foreground">Clientes Satisfeitos</h3>
                  </div>

                  <div className="bg-card/80 backdrop-blur-sm border border-border rounded-xl p-5 hover:border-primary/30 transition-colors">
                    <div className="text-xl sm:text-2xl font-display font-bold text-primary mb-1">Casacor</div>
                    <h3 className="text-xs sm:text-sm text-muted-foreground">2023 / 2024 / 2025</h3>
                  </div>

                  <div className="bg-card/80 backdrop-blur-sm border border-border rounded-xl p-5 hover:border-primary/30 transition-colors">
                    <div className="text-3xl sm:text-4xl font-display font-bold text-primary mb-1">4.9★</div>
                    <h3 className="text-sm text-muted-foreground">Google</h3>
                  </div>

                  <div className="bg-card/80 backdrop-blur-sm border border-border rounded-xl p-5 hover:border-primary/30 transition-colors">
                    <div className="text-3xl sm:text-4xl font-display font-bold text-primary mb-1">+120</div>
                    <h3 className="text-sm text-muted-foreground">Obras Concluídas</h3>
                  </div>

                  <div className="bg-card/80 backdrop-blur-sm border border-border rounded-xl p-5 hover:border-primary/30 transition-colors">
                    <div className="text-3xl sm:text-4xl font-display font-bold text-primary mb-1">7 Anos</div>
                    <h3 className="text-sm text-muted-foreground">Experiência em Alto Padrão</h3>
                  </div>

                  <div className="bg-card/80 backdrop-blur-sm border border-border rounded-xl p-5 hover:border-primary/30 transition-colors">
                    <div className="text-2xl sm:text-3xl font-display font-bold text-primary mb-1">+13.000 m²</div>
                    <h3 className="text-sm text-muted-foreground">reformados</h3>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ProposalFormModal open={isModalOpen} onOpenChange={setIsModalOpen} />
    </>
  );
};

export default HeroVariant;
