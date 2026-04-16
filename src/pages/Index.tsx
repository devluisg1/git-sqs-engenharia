import Header from "@/components/Header";
import Hero from "@/components/Hero";
import WhySQS from "@/components/WhySQS";
import Portfolio from "@/components/Portfolio";
import Process from "@/components/Process";
import Testimonials from "@/components/Testimonials";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

const Index = () => {
  return (
    <main className="min-h-screen">
      <Header />
      <div id="hero-section">
        <Hero />
      </div>
      <div id="portfolio">
        <Portfolio />
      </div>
      <div id="why-sqs">
        <WhySQS />
      </div>
      <div id="process">
        <Process />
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

export default Index;
