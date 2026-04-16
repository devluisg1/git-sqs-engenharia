import project1 from "@/assets/projects/new-project-1.webp";
import project2 from "@/assets/projects/new-project-2.webp";
import project3 from "@/assets/projects/new-project-3.webp";
import project4 from "@/assets/projects/new-project-4.webp";
import project5 from "@/assets/projects/apartamento-sg.webp";
import project6 from "@/assets/projects/starbucks.webp";
import project7 from "@/assets/projects/new-project-6.webp";
import project8 from "@/assets/projects/new-project-7.webp";
import project9 from "@/assets/projects/new-project-8.webp";

const projects = [
  { image: project1, title: "Clínica FTR", type: "Comercial" },
  { image: project2, title: "Instituto SA", type: "Comercial" },
  { image: project3, title: "Apartamento IR", type: "Residencial" },
  { image: project4, title: "Casa Aroma - CASACOR", type: "Comercial" },
  { image: project5, title: "Apartamento SG", type: "Residencial" },
  { image: project6, title: "Starbucks", type: "Comercial" },
  { image: project7, title: "Apartamento PA", type: "Residencial" },
  { image: project8, title: "Apartamento PR", type: "Residencial" },
  { image: project9, title: "Clínica Ortho", type: "Comercial" },
];

const Portfolio = () => {
  return (
    <section id="portfolio" className="relative py-20 md:py-24 lg:py-32 overflow-hidden bg-background">
      {/* Engineering Grid */}
      <div className="absolute inset-0 engineering-grid opacity-30" />

      <div className="relative z-10 container mx-auto px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-12 text-center animate-fade-up">
            <div className="inline-block px-4 py-1 bg-primary/5 rounded-full mb-6">
              <span className="text-xs font-bold tracking-widest text-primary uppercase">
                Portfólio
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-display font-bold text-foreground mb-4 break-words px-2">
              Obras Executadas com Excelência
            </h2>
            <p className="text-base md:text-lg text-muted-foreground break-words px-2">
              Projetos residenciais e comerciais de alto padrão em Brasília
            </p>
          </div>

          {/* Gallery Grid */}
          <div
            className="grid grid-cols-2 md:grid-cols-3 gap-4 lg:gap-6 animate-scale-in"
            style={{ animationDelay: "0.1s" }}
          >
            {projects.map((project, index) => (
              <div
                key={index}
                className="group relative overflow-hidden rounded-2xl aspect-[4/3] bg-card border-2 border-border hover:border-primary/30 transition-all duration-500 hover:scale-105 hover:shadow-[var(--shadow-luxury)]"
              >
                <img
                  src={project.image}
                  alt={project.title}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/50 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500">
                  <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                    <span className="inline-block px-3 py-1 bg-primary-foreground/20 backdrop-blur-sm rounded-full text-xs font-bold text-primary-foreground mb-2">
                      {project.type}
                    </span>
                    <h4 className="text-lg font-display font-bold text-primary-foreground">
                      {project.title}
                    </h4>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
