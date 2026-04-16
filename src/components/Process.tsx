import { Calculator, FileCheck2, ClipboardList, Users, BadgeCheck } from "lucide-react";

const steps = [
  {
    number: "01",
    icon: Calculator,
    title: "Orçamento",
    description:
      "Analisamos o projeto do seu arquiteto e transformamos em um Orçamento Detalhado em 2 dias úteis.",
  },
  {
    number: "02",
    icon: FileCheck2,
    title: "Contrato",
    description:
      "Elaboração de contrato com cláusulas claras sobre o escopo e o custo da execução. Sua tranquilidade documentada.",
  },
  {
    number: "03",
    icon: ClipboardList,
    title: "Planejamento",
    description:
      "Planejamento de obra técnico e estruturado, com cronograma detalhado e definição de todas as etapas.",
  },
  {
    number: "04",
    icon: Users,
    title: "Gestão Profissional",
    description:
      "Execução com acompanhamento diário de engenheiro, gerenciamento de equipes e comunicação contínua com você e seu arquiteto.",
  },
  {
    number: "05",
    icon: BadgeCheck,
    title: "Entrega",
    description: "Entrega da obra limpa e pronta para você desfrutar, com garantia estendida dos serviços executados.",
  },
];


const Process = () => {
  return (
    <section id="process" className="relative py-20 md:py-24 lg:py-32 overflow-hidden bg-background">
      {/* Engineering Grid */}
      <div className="absolute inset-0 engineering-grid opacity-30" />

      <div className="relative z-10 container mx-auto px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16 lg:mb-20 animate-fade-up">
            <div className="inline-block px-4 py-1 bg-primary/5 rounded-full mb-6">
              <span className="text-xs font-bold tracking-widest text-primary uppercase">
                Nosso Método
              </span>
            </div>
            <h2 className="text-[2rem] sm:text-3xl md:text-4xl lg:text-6xl font-display font-bold text-foreground mb-6 break-words px-2">
              Processo de 5 Etapas
              <span className="block mt-2 text-primary">
                para uma Reforma Profissional
              </span>
            </h2>
            <p className="text-base md:text-lg lg:text-2xl text-muted-foreground max-w-3xl mx-auto break-words px-2">
              Transparência e Qualidade em Cada Passo
            </p>
          </div>

          {/* Process Steps */}
          <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-8 mb-20">
            {steps.map((step, index) => (
              <div
                key={index}
                className="relative group animate-fade-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {/* Connection Line (desktop only) */}
                {index < 4 && (
                  <div className="hidden lg:block absolute top-12 left-full w-full h-0.5 bg-gradient-to-r from-primary/50 to-transparent -translate-x-8" />
                )}

                <div className="relative bg-card border-2 border-border rounded-2xl p-6 md:p-8 hover:border-primary/30 transition-all duration-500 hover:shadow-[var(--shadow-luxury)] group-hover:-translate-y-2">
                  {/* Number Badge */}
                  <div className="absolute -top-4 -right-4 w-14 h-14 bg-primary text-primary-foreground rounded-full flex items-center justify-center border-4 border-background font-display font-bold text-lg shadow-lg">
                    {step.number}
                  </div>

                  {/* Icon */}
                  <div className="mb-6 relative">
                    <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center group-hover:bg-primary/20 transition-colors duration-300">
                      <step.icon
                        className="w-7 h-7 text-primary"
                        strokeWidth={1.5}
                      />
                    </div>
                    <div className="absolute -bottom-1 left-0 w-10 h-1 bg-primary/30 group-hover:w-full transition-all duration-500" />
                  </div>

                  {/* Content */}
                  <h3 className="text-lg md:text-xl font-display font-bold text-foreground mb-3 break-words">
                    {step.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed text-sm">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};

export default Process;
