import { UserCheck, Calendar, Award } from "lucide-react";
import buildingImage from "@/assets/luxury-house-exterior.jpg";

const benefits = [
  {
    icon: UserCheck,
    number: "01",
    title: "Acompanhamento Diário com Engenheiro",
    description: "Gestão Profissional e Qualificada",
    details:
      "Sua obra tem o acompanhamento diário de um engenheiro qualificado, garantindo controle técnico em todas as etapas da execução.",
  },
  {
    icon: Calendar,
    number: "02",
    title: "Planejamento Técnico e Estruturado",
    description: "Cronograma Detalhado",
    details:
      "Utilizamos metodologias avançadas de gestão para criar um planejamento rigoroso, minimizando imprevistos e mantendo sua obra organizada.",
  },
  {
    icon: Award,
    number: "03",
    title: "Controle e Garantia de Qualidade",
    description: "Relatório Semanal Detalhado",
    details:
      "Acompanhamento contínuo com relatórios semanais detalhados, garantindo transparência total e alta qualidade na execução do seu projeto.",
  },
];

const WhySQS = () => {
  return (
    <section id="why-sqs" className="relative py-20 md:py-32 overflow-hidden bg-primary text-primary-foreground">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src={buildingImage}
          alt="Luxury building"
          className="w-full h-full object-cover opacity-15"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-primary/95 via-primary/90 to-primary/95" />
      </div>

      {/* Engineering Grid */}
      <div className="absolute inset-0 z-[1]">
        <div
          className="w-full h-full opacity-10"
          style={{
            backgroundImage: `linear-gradient(to right, rgba(255, 255, 255, 0.1) 1px, transparent 1px),
              linear-gradient(to bottom, rgba(255, 255, 255, 0.1) 1px, transparent 1px)`,
            backgroundSize: "40px 40px",
          }}
        />
      </div>

      {/* Decorative Lines */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary-foreground/30 to-transparent z-[2]" />

      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center mb-20 space-y-6">
            <div className="inline-block">
              <div className="text-xs font-bold tracking-[0.3em] uppercase mb-4">
                Nossos Diferenciais
              </div>
            </div>
            <h2 className="text-[2rem] sm:text-3xl md:text-5xl lg:text-6xl font-display font-bold leading-tight break-words px-2">
              Por que a SQS é a Opção
              <span className="block mt-2">mais Segura para Sua Reforma?</span>
            </h2>
            <div className="flex justify-center">
              <div className="h-1 w-24 bg-primary-foreground/50" />
            </div>
            <p className="text-base md:text-lg lg:text-xl opacity-90 max-w-3xl mx-auto break-words px-2">
              O Custo de um Serviço Profissional é a Sua Garantia contra Prejuízos.
            </p>
          </div>

          {/* Benefits Grid */}
          <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon;
              return (
                 <div
                  key={index}
                  className="group relative bg-primary-foreground/5 backdrop-blur-sm border border-primary-foreground/10 rounded-2xl p-6 md:p-8 hover:bg-primary-foreground/10 transition-all duration-500 hover:scale-105 hover:shadow-2xl animate-fade-up"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  {/* Number Badge */}
                  <div className="absolute -top-4 -right-4 w-16 h-16 bg-primary-foreground/10 backdrop-blur-sm rounded-full flex items-center justify-center border border-primary-foreground/20">
                    <span className="text-2xl font-display font-bold">
                      {benefit.number}
                    </span>
                  </div>

                  {/* Icon */}
                  <div className="mb-6 relative">
                    <div className="w-16 h-16 bg-primary-foreground/10 rounded-xl flex items-center justify-center group-hover:bg-primary-foreground/20 transition-colors duration-300">
                      <Icon className="w-8 h-8" strokeWidth={1.5} />
                    </div>
                    <div className="absolute -bottom-1 left-0 w-12 h-1 bg-primary-foreground/30 group-hover:w-full transition-all duration-500" />
                  </div>

                  {/* Content */}
                  <h3 className="text-xl md:text-2xl font-display font-bold mb-4 break-words">
                    {benefit.title}
                  </h3>
                  <p className="text-sm md:text-base text-primary-foreground/80 leading-relaxed break-words">
                    {benefit.details}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Decorative Lines */}
      <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary-foreground/30 to-transparent z-[2]" />
    </section>
  );
};

export default WhySQS;
