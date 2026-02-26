import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Process from "@/components/Process";
import Industries from "@/components/Industries";
import Capabilities from "@/components/Capabilities";
import AIERPImpact from "@/components/AIERPImpact";
import Testimonials from "@/components/Testimonials";
import CTA from "@/components/CTA";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function Page() {
  return (
    <>
      <Navbar />
      <Hero />
      <AIERPImpact />
      <Services />
      <Process />
      <Industries />
      <Capabilities />
      <Testimonials />
      <CTA />
      <Footer />
    </>
  );
}
