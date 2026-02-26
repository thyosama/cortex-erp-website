import LiquidEther from "@/components/LiquidEther";

const items = [
  {
    title: "Discovery and Fit-Gap",
    desc:
      "Analyze processes and requirements to select and scope the right ERP solution."
  },
  {
    title: "Implementation and Configuration",
    desc:
      "Design modules, workflows and data models aligned to business needs."
  },
  {
    title: "Data Migration",
    desc:
      "Plan and execute migration from legacy systems with validation and reconciliation."
  },
  {
    title: "Integration",
    desc:
      "Connect ERP with finance, CRM, ecommerce, BI and other enterprise systems."
  },
  {
    title: "Training and Change Management",
    desc:
      "Enable users and stakeholders with role-based training and adoption support."
  },
  {
    title: "Managed Support",
    desc:
      "Continuous monitoring, enhancements and SLA-backed operations."
  }
];

export default function Services() {
  return (
    <section id="services" className="py-20 relative bg-[#000814]">
      {/* LiquidEther Background */}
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
          isBounce={false}
          resolution={0.5}
        />
      </div>
      <div className="container space-y-8 relative z-10">
        <h2 className="text-3xl font-semibold text-white">ERP services</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((item) => (
            <div key={item.title} className="rounded-2xl glass p-6">
              <div className="text-lg font-medium text-white">{item.title}</div>
              <div className="text-sm text-gray-300 mt-2">{item.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
