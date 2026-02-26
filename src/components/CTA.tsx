import ContactForm from "@/components/ContactForm";
import LiquidEther from "@/components/LiquidEther";

export default function CTA() {
  return (
    <section id="contact" className="py-20 relative bg-[#000814]">
      <div className="absolute inset-0 opacity-30">
        <LiquidEther
          mouseForce={20}
          cursorSize={100}
          isViscous
          viscous={30}
          colors={["#5227FF","#FF9FFC","#B19EEF"]}
          autoDemo
          autoSpeed={0.5}
          autoIntensity={2.2}
          resolution={0.5}
        />
      </div>
      <div className="container space-y-12 relative z-10">
        {/* Header Banner */}
        <div className="rounded-2xl p-8 bg-linear-brand text-white shadow-glow">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-3xl font-semibold">Ready to modernize your ERP?</h2>
            <p className="mt-3 text-white/90">
              Schedule a consultation to assess your processes and roadmap.
            </p>
          </div>
        </div>
        
        {/* Contact Form */}
        <ContactForm />
        
        {/* Alternative Contact */}
        <div className="text-center">
          <p className="text-gray-400">Prefer email?</p>
          <a
            href="mailto:Info@cortex-technology.vip"
            className="text-brand-400 hover:text-brand-300 transition-colors font-medium"
          >
            Info@cortex-technology.vip
          </a>
        </div>
      </div>
    </section>
  );
}
