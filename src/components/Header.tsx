import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { trackNavigation, trackButtonClick, trackWhatsAppClick } from "@/lib/gtm";
import logo from "@/assets/logo.png";
import whatsappLogo from "@/assets/whatsapp-logo.png";
const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  const scrollToSection = (id: string) => {
    trackNavigation(id);
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
      setIsMobileMenuOpen(false);
    }
  };
  const menuItems = [{
    label: "Início",
    id: "hero-section"
  }, {
    label: "Diferenciais",
    id: "why-sqs"
  }, {
    label: "Processo",
    id: "process"
  }, {
    label: "Depoimentos",
    id: "testimonials"
  }];
  return <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled || isMobileMenuOpen ? "bg-background backdrop-blur-xl shadow-[var(--shadow-premium)] border-b border-border/50" : "bg-transparent"}`}>
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <div className="cursor-pointer" onClick={() => scrollToSection("hero-section")}>
            <img src={logo} alt="SQS Engenharia" className="h-16 md:h-20 hover:scale-105 transition-transform duration-300" />
          </div>

          {/* Desktop Menu */}
          <nav className="hidden md:flex items-center gap-8">
            {menuItems.map(item => <button key={item.id} onClick={() => scrollToSection(item.id)} className="text-sm font-semibold text-foreground/70 hover:text-foreground transition-colors duration-300 relative group">
                {item.label}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary group-hover:w-full transition-all duration-300" />
              </button>)}
            
            <button onClick={() => {
            trackButtonClick("solicitar_orcamento", "header");
            scrollToSection("hero-section");
          }} className="px-6 py-2.5 bg-primary text-primary-foreground font-bold text-sm rounded-lg hover:bg-primary/90 transition-all duration-300 hover:scale-105">
              Solicitar Orçamento
            </button>
          </nav>

          {/* Mobile Menu Button */}
          <button className="md:hidden p-2" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && <nav className="md:hidden py-6 border-t border-border/50 animate-fade-in bg-background">
            <div className="flex flex-col gap-4">
              {menuItems.map(item => <button key={item.id} onClick={() => scrollToSection(item.id)} className="text-left text-sm font-semibold text-foreground/70 hover:text-foreground transition-colors duration-300 py-2">
                  {item.label}
                </button>)}
              <button onClick={() => {
            trackButtonClick("solicitar_orcamento", "mobile_menu");
            scrollToSection("hero-section");
          }} className="mt-2 px-6 py-3 bg-primary text-primary-foreground font-bold text-sm rounded-lg hover:bg-primary/90 transition-all duration-300">
                Solicitar Orçamento
              </button>
            </div>
          </nav>}
      </div>
    </header>;
};
export default Header;