import { Quote, Star, ChevronLeft, ChevronRight } from "lucide-react";
import { useState, useEffect } from "react";
import luxuryInterior from "@/assets/modern-apartment.jpg";

const testimonials = [
  {
    quote:
      "Tive uma ótima experiência com a empresa. O acompanhamento da obra foi transparente e ágil, sempre com retorno rápido às minhas dúvidas. A execução foi feita em prazo surpreendentemente curto, sem abrir mão da qualidade. O padrão de acabamento ficou excelente, atendendo minhas expectativas.",
    author: "Juliano Aveiro",
    time: "Há 6 semanas",
    rating: 5,
  },
  {
    quote:
      "Já fiz duas reformas de apartamento completas com a SQS, e ambas as experiências foram muito positivas. O atendimento deles é diferenciado, ágil e eficaz. Contam com profissionais de construção civil de alto nível e a gestão da obra é excelente. O tempo todo mantém a comunicação aberta com o cliente e arquiteta, de forma transparente e objetiva. Recomendo.",
    author: "Eduardo Pastore",
    time: "Há 18 semanas",
    rating: 5,
  },
  {
    quote:
      "Fizemos uma reforma razoavelmente grande em nossa casa. Empresa responsável, cumpre prazos (bem organizada nesse aspecto), equipe de engenheiros competentes, sempre apresentando soluções à eventuais \"surpresas\" na obra (evento não incomum em reformas). Segue com rigor o projeto arquitetônico. Recomendo.",
    author: "Herbert Brüggemann",
    time: "Há 6 meses",
    rating: 5,
  },
  {
    quote:
      "A empresa e excepcional uma experiência fantástica uma empresa de muita responsabilidade qualidade e sinceridade no seu trabalho muito preocupada com seus prazos e com a qualidade dos seus serviços sempre procurando a satisfação dos seus clientes.",
    author: "Renato Ferreira",
    time: "Há 6 anos",
    rating: 5,
  },
  {
    quote:
      "Minha experiência com a SQS não poderia ter sido melhor, foi a nossa primeira obra e tudo deu muito certo! O cuidado da SQS com o projeto, a limpeza do local, as normas do prédio e com a vizinhança foi impecável. Os profissionais que executaram a obra eram excelentes, o acabamento ficou ótimo e o atendimento pós obra também foi maravilhoso. Já recomendei a SQS para vários amigos!",
    author: "Aline Mondini CR",
    time: "Há 6 meses",
    rating: 5,
  },
  {
    quote:
      "Excelente serviço. Eles foram responsáveis pela execução da obra do meu apartamento e foram impecáveis do início ao fim. A preparação foi muito cuidadosa e toda a execução ocorreu com a melhor qualidade possível. Até mesmo intercorrências normais em uma obra foram prontamente solucionadas pela equipe. Recomendo fortemente!",
    author: "Pedro Guimarães",
    time: "Há 6 meses",
    rating: 5,
  },
];

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [itemsPerPage, setItemsPerPage] = useState(3);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 768) {
        setItemsPerPage(1);
      } else if (window.innerWidth < 1024) {
        setItemsPerPage(2);
      } else {
        setItemsPerPage(3);
      }
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const maxIndex = Math.ceil(testimonials.length / itemsPerPage) - 1;

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
  };

  const visibleTestimonials = testimonials.slice(
    currentIndex * itemsPerPage,
    currentIndex * itemsPerPage + itemsPerPage
  );

  return (
    <section id="testimonials" className="relative py-20 md:py-32 overflow-hidden bg-primary text-primary-foreground">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src={luxuryInterior}
          alt="Luxury interior"
          className="w-full h-full object-cover opacity-10"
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

      {/* Decorative corner elements */}
      <div className="absolute top-0 left-0 w-32 h-32 border-t-2 border-l-2 border-primary-foreground/20 z-[2]" />
      <div className="absolute bottom-0 right-0 w-32 h-32 border-b-2 border-r-2 border-primary-foreground/20 z-[2]" />

      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16 space-y-6">
            <div className="inline-block">
              <div className="text-xs font-bold tracking-[0.3em] uppercase mb-4">
                Depoimentos
              </div>
            </div>
            <h2 className="text-[2rem] sm:text-3xl md:text-5xl lg:text-6xl font-display font-bold leading-tight break-words px-2">
              Quem Confia na
              <span className="block mt-2">Excelência SQS</span>
            </h2>
            <div className="flex justify-center">
              <div className="h-1 w-24 bg-primary-foreground/50" />
            </div>
            <p className="text-base md:text-lg lg:text-xl opacity-90 break-words px-2">
              Arquitetos e Clientes Satisfeitos
            </p>
          </div>

          {/* Testimonials Carousel */}
          <div className="relative">
            {/* Navigation Buttons */}
            <button
              onClick={prevSlide}
              className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 lg:-translate-x-12 z-20 w-12 h-12 bg-primary-foreground/10 backdrop-blur-sm border border-primary-foreground/20 rounded-full flex items-center justify-center hover:bg-primary-foreground/20 transition-all duration-300"
              aria-label="Depoimento anterior"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button
              onClick={nextSlide}
              className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 lg:translate-x-12 z-20 w-12 h-12 bg-primary-foreground/10 backdrop-blur-sm border border-primary-foreground/20 rounded-full flex items-center justify-center hover:bg-primary-foreground/20 transition-all duration-300"
              aria-label="Próximo depoimento"
            >
              <ChevronRight className="w-6 h-6" />
            </button>

            {/* Cards */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 px-8 lg:px-0">
              {visibleTestimonials.map((testimonial, index) => (
                <div
                  key={currentIndex * itemsPerPage + index}
                  className="group relative bg-primary-foreground/5 backdrop-blur-sm border border-primary-foreground/10 rounded-2xl p-6 md:p-8 hover:bg-primary-foreground/10 transition-all duration-500 hover:scale-105 hover:shadow-2xl animate-fade-in"
                >
                  {/* Decorative Corner */}
                  <div className="absolute top-0 right-0 w-16 h-16 border-t-2 border-r-2 border-primary-foreground/20 rounded-tr-2xl" />
                  <div className="absolute bottom-0 left-0 w-16 h-16 border-b-2 border-l-2 border-primary-foreground/20 rounded-bl-2xl" />

                  {/* Quote Icon */}
                  <div className="mb-6 flex items-start justify-between">
                    <div className="w-12 h-12 bg-primary-foreground/10 rounded-full flex items-center justify-center group-hover:bg-primary-foreground/20 transition-colors duration-300">
                      <Quote className="w-6 h-6" strokeWidth={1.5} />
                    </div>
                    {/* Star Rating */}
                    <div className="flex gap-1">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star
                          key={i}
                          className="w-4 h-4 fill-current"
                          strokeWidth={0}
                        />
                      ))}
                    </div>
                  </div>

                  {/* Content */}
                  <p className="text-primary-foreground/90 leading-relaxed mb-6 text-sm md:text-base break-words line-clamp-6">
                    "{testimonial.quote}"
                  </p>

                  {/* Author */}
                  <div className="border-t border-primary-foreground/20 pt-4">
                    <p className="font-display font-bold text-lg">
                      {testimonial.author}
                    </p>
                    <p className="text-primary-foreground/70 text-sm mt-1">
                      {testimonial.time}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Dots Indicator */}
            <div className="flex justify-center gap-2 mt-8">
              {Array.from({ length: maxIndex + 1 }).map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    index === currentIndex
                      ? "w-8 bg-primary-foreground"
                      : "bg-primary-foreground/30 hover:bg-primary-foreground/50"
                  }`}
                  aria-label={`Ir para página ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
