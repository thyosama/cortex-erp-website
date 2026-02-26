import LiquidEther from "@/components/LiquidEther";

const steps = [
  { k: "01", t: "Discovery", d: "Understand objectives, constraints and key processes." },
  { k: "02", t: "Fit-Gap", d: "Map requirements to ERP capabilities and identify gaps." },
  { k: "03", t: "Design", d: "Blueprint modules, data, roles and workflows." },
  { k: "04", t: "Build", d: "Configure, extend and integrate systems." },
  { k: "05", t: "Test", d: "Validate end-to-end with users and stakeholders." },
  { k: "06", t: "Go-live", d: "Cutover with hypercare and performance monitoring." },
  { k: "07", t: "Optimize", d: "Continual improvements and managed support." }
];

export default function Process() {
  return (
    <section id="process" className="py-20 relative bg-[#000814]">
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
        <h2 className="text-3xl font-semibold text-white">Implementation process</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {steps.map((s) => (
            <div key={s.k} className="rounded-2xl glass p-6">
              <div className="text-brand-400 font-semibold">{s.k}</div>
              <div className="text-lg mt-1 text-white">{s.t}</div>
              <div className="text-sm text-gray-300 mt-2">{s.d}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
