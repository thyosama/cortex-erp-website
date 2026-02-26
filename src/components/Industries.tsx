import LiquidEther from "@/components/LiquidEther";

const industries = [
  { t: "Manufacturing", d: "MRP, production planning, shop floor, quality." },
  { t: "Retail and Distribution", d: "Inventory, warehousing, pricing, omnichannel." },
  { t: "Services", d: "Projects, time and expense, billing." },
  { t: "Healthcare", d: "Compliance, scheduling, procurement." },
  { t: "Construction", d: "Cost control, procurement, field operations." },
  { t: "FMCG", d: "Demand planning, logistics, trade promotions." }
];

export default function Industries() {
  return (
    <section id="industries" className="py-20 relative bg-[#000814]">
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
      <div className="container space-y-8 relative z-10">
        <h2 className="text-3xl font-semibold text-white">Industries</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {industries.map((i) => (
            <div key={i.t} className="rounded-2xl glass p-6">
              <div className="text-lg font-medium text-white">{i.t}</div>
              <div className="text-sm text-gray-300 mt-2">{i.d}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
