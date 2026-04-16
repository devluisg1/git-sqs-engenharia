import Header from "@/components/Header";
import HeroVariant from "@/components/HeroVariant";
import WhySQS from "@/components/WhySQS";
import Portfolio from "@/components/Portfolio";
import ProcessVariant from "@/components/ProcessVariant";
import Testimonials from "@/components/Testimonials";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

const Variant = () => {
  return (
    <main className="min-h-screen">
      <Header />
      <div id="hero-section">
        <HeroVariant />
      </div>
      <div id="portfolio">
        <Portfolio />
      </div>
      <div id="why-sqs">
        <WhySQS />
      </div>
      <div id="process">
        <ProcessVariant />
      </div>
      <div id="testimonials">
        <Testimonials />
      </div>
      <FinalCTA />
      <Footer />
      <WhatsAppButton />
    </main>
  );
};

export default Variant;
