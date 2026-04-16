import { Calculator, FileCheck2, ClipboardList, Users, BadgeCheck, FileText, PiggyBank } from "lucide-react";

const steps = [
  {
    number: "01",
    icon: Calculator,
    title: "Orçamento Detalhado",
    description:
      "Analisamos o projeto do seu arquiteto e transformamos em um Orçamento Detalhado em 2 dias úteis, com transparência total de custos.",
  },
  {
    number: "02",
    icon: FileCheck2,
    title: "Contrato Transparente",
    description:
      "Elaboração de contrato com cláusulas claras sobre escopo, custo fixo e prazos. Controle financeiro garantido por documento.",
  },
  {
    number: "03",
    icon: ClipboardList,
    title: "Planejamento Estruturado",
    description:
      "Cronograma detalhado com todas as etapas, custos previstos e marcos de entrega para total controle do seu investimento.",
  },
  {
    number: "04",
    icon: Users,
    title: "Gestão com Engenheiro",
    description:
      "Acompanhamento diário de engenheiro, gerenciamento de equipes e comunicação contínua com você e seu arquiteto.",
  },
  {
    number: "05",
    icon: BadgeCheck,
    title: "Entrega Garantida",
    description: 
      "Entrega da obra limpa e pronta, com garantia estendida dos serviços executados e documentação completa.",
  },
];

const ProcessVariant = () => {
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
                com Transparência Total
              </span>
            </h2>
            <p className="text-base md:text-lg lg:text-2xl text-muted-foreground max-w-3xl mx-auto break-words px-2">
              Controle Financeiro e Qualidade em Cada Passo
            </p>
          </div>

          {/* Transparency Highlight Box */}
          <div className="mb-16 bg-primary/5 border-2 border-primary/20 rounded-2xl p-6 md:p-8 animate-fade-up" style={{ animationDelay: "0.1s" }}>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0">
                  <FileText className="w-6 h-6 text-primary" strokeWidth={1.5} />
                </div>
                <div>
                  <h3 className="font-display font-bold text-foreground mb-1">Relatórios Semanais Detalhados</h3>
                  <p className="text-sm text-muted-foreground">Acompanhe cada etapa com documentação completa do progresso e custos</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0">
                  <PiggyBank className="w-6 h-6 text-primary" strokeWidth={1.5} />
                </div>
                <div>
                  <h3 className="font-display font-bold text-foreground mb-1">Controle Financeiro Total</h3>
                  <p className="text-sm text-muted-foreground">Custo fixo garantido por contrato, sem surpresas no orçamento</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Users className="w-6 h-6 text-primary" strokeWidth={1.5} />
                </div>
                <div>
                  <h3 className="font-display font-bold text-foreground mb-1">Comunicação Transparente</h3>
                  <p className="text-sm text-muted-foreground">Canal direto com engenheiro responsável para todas as decisões</p>
                </div>
              </div>
            </div>
          </div>

          {/* Process Steps */}
          <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-8">
            {steps.map((step, index) => (
              <div
                key={index}
                className="relative group animate-fade-up"
                style={{ animationDelay: `${(index + 1) * 0.1}s` }}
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

export default ProcessVariant;
