import LiquidEther from "@/components/LiquidEther";

const testimonials = [
  {
    name: "Sarah Mitchell",
    role: "Operations Director",
    company: "TechManufacture Inc.",
    industry: "Manufacturing",
    quote: "Cortex streamlined our production and inventory processes, reducing lead times by 30% and virtually eliminating data entry errors. The implementation was seamless.",
    metric: "30% faster lead times"
  },
  {
    name: "Michael Chen",
    role: "CFO",
    company: "ProServices Global",
    industry: "Professional Services",
    quote: "The team delivered a smooth migration from our legacy system and gave us real-time financial visibility across all our business units. ROI was achieved in under 6 months.",
    metric: "<6 month ROI"
  },
  {
    name: "Jennifer Park",
    role: "IT Manager",
    company: "RetailConnect",
    industry: "Retail & Distribution",
    quote: "Integrations across our ecommerce platform, CRM, and ERP were reliable and fast to implement. The 24/7 support has been invaluable for our operations.",
    metric: "99.9% uptime"
  },
  {
    name: "David Thompson",
    role: "Supply Chain Director",
    company: "GlobalDistribute",
    industry: "Distribution",
    quote: "The visibility we gained into our supply chain operations has been transformative. We can now track inventory across 15 warehouses in real-time.",
    metric: "15 warehouses integrated"
  },
  {
    name: "Lisa Rodriguez",
    role: "VP of Operations",
    company: "HealthCare Systems",
    industry: "Healthcare",
    quote: "Compliance was our biggest concern, and Cortex ensured every aspect met regulatory requirements. The implementation was completed on schedule and under budget.",
    metric: "100% compliance"
  },
  {
    name: "Robert Kim",
    role: "Project Manager",
    company: "BuildRight Construction",
    industry: "Construction",
    quote: "Cost tracking and field operations management have improved dramatically. We now have complete visibility into project profitability in real-time.",
    metric: "Real-time project tracking"
  }
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-20 relative bg-[#000814]">
      <div className="absolute inset-0 opacity-25">
        <LiquidEther
          mouseForce={15}
          cursorSize={80}
          isViscous
          viscous={25}
          colors={["#5227FF","#FF9FFC","#B19EEF"]}
          autoDemo
          autoSpeed={0.4}
          autoIntensity={2.0}
          resolution={0.5}
        />
      </div>
      <div className="container space-y-8 relative z-10">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-3xl font-semibold text-white">What clients say</h2>
          <p className="mt-3 text-gray-400">Trusted by leading organizations across industries</p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial) => (
            <div key={testimonial.name} className="rounded-2xl glass p-6 space-y-4 hover:border-brand-500/20 transition-colors">
              <div className="flex items-center justify-between">
                <div className="text-xs text-brand-400 font-medium">{testimonial.industry}</div>
                <div className="text-xs text-brand-400/80">{testimonial.metric}</div>
              </div>
              <p className="text-sm text-gray-300 leading-relaxed">&ldquo;{testimonial.quote}&rdquo;</p>
              <div className="pt-4 border-t border-white/5">
                <div className="text-sm font-medium text-white">{testimonial.name}</div>
                <div className="text-xs text-gray-400">{testimonial.role}</div>
                <div className="text-xs text-gray-500">{testimonial.company}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

