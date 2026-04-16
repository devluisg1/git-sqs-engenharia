import { Mail, Phone, Instagram, Facebook, Linkedin, MapPin } from "lucide-react";
import logo from "@/assets/logo.png";

const Footer = () => {
  return (
    <footer className="relative bg-primary text-primary-foreground overflow-hidden">
      {/* Engineering Grid Pattern */}
      <div className="absolute inset-0 engineering-grid opacity-5" />
      
      {/* Decorative Top Border */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary-foreground/30 to-transparent" />

      <div className="container mx-auto px-4 py-20 relative z-10">
        <div className="max-w-7xl mx-auto">
          {/* Main Footer Content */}
          <div className="grid md:grid-cols-12 gap-12 mb-16">
            {/* Logo & About */}
            <div className="md:col-span-5">
              <img src={logo} alt="SQS Engenharia" className="h-14 mb-6 brightness-0 invert" />
              <p className="text-primary-foreground/80 leading-relaxed mb-6 max-w-md">
                Excelência em reformas de alto padrão em Brasília. Transformamos projetos em
                realidade dentro do prazo, com qualidade e custo fixo garantido por contrato.
              </p>
              
              {/* Location */}
              <div className="flex items-start gap-3 text-primary-foreground/80 mb-4">
                <MapPin className="w-5 h-5 mt-1 flex-shrink-0" />
                <span>Brasília - DF</span>
              </div>

              {/* Social Media */}
              <div className="mt-8">
                <h4 className="font-bold text-lg mb-4">Redes Sociais</h4>
                <div className="flex gap-4">
                  <a
                    href="https://www.instagram.com/sqs.engenharia/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 rounded-xl border-2 border-primary-foreground/20 hover:border-primary-foreground/40 hover:bg-primary-foreground/10 flex items-center justify-center transition-all duration-300 hover:scale-110"
                    aria-label="Instagram"
                  >
                    <Instagram className="w-5 h-5" />
                  </a>
                </div>
              </div>
            </div>

            {/* Quick Links */}
            <div className="md:col-span-3">
              <h3 className="font-display font-bold text-xl mb-6">Navegação</h3>
              <ul className="space-y-4">
                <li>
                  <a
                    href="#hero"
                    className="text-primary-foreground/80 hover:text-primary-foreground transition-colors duration-200 inline-flex items-center gap-2 group"
                  >
                    <span className="w-0 h-px bg-primary-foreground/50 group-hover:w-4 transition-all duration-300" />
                    Início
                  </a>
                </li>
                <li>
                  <a
                    href="#why-sqs"
                    className="text-primary-foreground/80 hover:text-primary-foreground transition-colors duration-200 inline-flex items-center gap-2 group"
                  >
                    <span className="w-0 h-px bg-primary-foreground/50 group-hover:w-4 transition-all duration-300" />
                    Por que SQS
                  </a>
                </li>
                <li>
                  <a
                    href="#process"
                    className="text-primary-foreground/80 hover:text-primary-foreground transition-colors duration-200 inline-flex items-center gap-2 group"
                  >
                    <span className="w-0 h-px bg-primary-foreground/50 group-hover:w-4 transition-all duration-300" />
                    Nosso Processo
                  </a>
                </li>
                <li>
                  <a
                    href="#testimonials"
                    className="text-primary-foreground/80 hover:text-primary-foreground transition-colors duration-200 inline-flex items-center gap-2 group"
                  >
                    <span className="w-0 h-px bg-primary-foreground/50 group-hover:w-4 transition-all duration-300" />
                    Depoimentos
                  </a>
                </li>
              </ul>
            </div>

            {/* Contact */}
            <div className="md:col-span-4">
              <h3 className="font-display font-bold text-xl mb-6">Contato</h3>
              <ul className="space-y-4">
                <li>
                  <a
                    href="mailto:contato@sqsengenharia.com.br"
                    className="flex items-center gap-3 text-primary-foreground/80 hover:text-primary-foreground transition-colors duration-200 group"
                  >
                    <div className="w-10 h-10 rounded-lg bg-primary-foreground/10 flex items-center justify-center group-hover:bg-primary-foreground/20 transition-colors">
                      <Mail className="w-5 h-5" />
                    </div>
                    <span className="break-all">contato@sqsengenharia.com.br</span>
                  </a>
                </li>
                <li>
                  <a
                    href="tel:+5561999975506"
                    className="flex items-center gap-3 text-primary-foreground/80 hover:text-primary-foreground transition-colors duration-200 group"
                  >
                    <div className="w-10 h-10 rounded-lg bg-primary-foreground/10 flex items-center justify-center group-hover:bg-primary-foreground/20 transition-colors">
                      <Phone className="w-5 h-5" />
                    </div>
                    <span>(61) 99997-5506</span>
                  </a>
                </li>
              </ul>

              {/* Business Hours */}
              <div className="mt-8 p-4 border-2 border-primary-foreground/20 rounded-xl">
                <h4 className="font-bold mb-2">Horário de Atendimento</h4>
                <p className="text-sm text-primary-foreground/80">
                  Segunda a Sexta: 8h - 18h<br />
                  Sábado: 8h - 12h
                </p>
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="pt-8 border-t-2 border-primary-foreground/20">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-primary-foreground/60">
              <p>© 2025 SQS Engenharia. Todos os direitos reservados.</p>
              <div className="flex gap-6">
                <a href="#" className="hover:text-primary-foreground transition-colors duration-200">
                  Política de Privacidade
                </a>
                <a href="#" className="hover:text-primary-foreground transition-colors duration-200">
                  Termos de Uso
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
