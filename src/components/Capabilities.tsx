import { Zap, Shield, Users, BarChart3, Cloud, Headphones } from "lucide-react";
import LiquidEther from "@/components/LiquidEther";

const capabilities = [
  {
    icon: Zap,
    title: "Rapid Deployment",
    description: "Accelerated implementation methodology reduces time-to-value by 30%. Get up and running faster with pre-configured templates and proven frameworks."
  },
  {
    icon: Shield,
    title: "Enterprise Security",
    description: "Bank-grade security with SOC 2 Type II compliance, encryption at rest and in transit, role-based access control, and comprehensive audit trails."
  },
  {
    icon: Users,
    title: "Change Management",
    description: "Comprehensive training programs and adoption strategies ensure smooth transitions. We prepare your team for success with hands-on workshops and documentation."
  },
  {
    icon: BarChart3,
    title: "Advanced Analytics",
    description: "Real-time dashboards and BI integrations provide actionable insights. Make data-driven decisions with customizable reports and predictive analytics."
  },
  {
    icon: Cloud,
    title: "Cloud & Hybrid Ready",
    description: "Deploy on-premise, in the cloud, or hybrid. Seamless migration paths and multi-cloud support ensure flexibility as your needs evolve."
  },
  {
    icon: Headphones,
    title: "24/7 Support",
    description: "Round-the-clock managed support with guaranteed SLAs. Dedicated success managers and priority response times keep your operations running smoothly."
  }
];

export default function Capabilities() {
  return (
    <section className="py-20 relative bg-[#000814]">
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
      <div className="container space-y-8">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-3xl font-semibold text-white">Why choose Cortex</h2>
          <p className="mt-3 text-gray-400">
            Enterprise-grade capabilities designed for operational excellence
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {capabilities.map((capability) => {
            const Icon = capability.icon;
            return (
              <div key={capability.title} className="rounded-2xl glass p-6 space-y-4 hover:border-brand-500/20 transition-colors">
                <div className="w-12 h-12 rounded-lg bg-brand-500/10 flex items-center justify-center">
                  <Icon className="text-brand-400" size={24} />
                </div>
                <h3 className="text-lg font-medium text-white">{capability.title}</h3>
                <p className="text-sm text-gray-300 leading-relaxed">{capability.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
