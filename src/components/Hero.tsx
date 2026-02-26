import Logo from "@/components/Logo";
import LogoImage from "@/components/LogoImage";
import Aurora from "@/components/Aurora";
import DecryptedText from "@/components/DecryptedText";

export default function Hero() {
  return (
    <section className="overflow-hidden relative bg-[#000814]">
      {/* Aurora Background */}
      <div className="absolute inset-0 opacity-40">
        <Aurora 
          colorStops={['#7cff67', '#B19EEF', '#5227FF']}
          amplitude={1.2}
          blend={0.6}
          speed={1.0}
        />
      </div>
      <div className="container relative py-24">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <Logo />
            <div className="text-sm tracking-widest">
              <DecryptedText 
                text="BUILD • INTEGRATE • SCALE"
                speed={80}
                maxIterations={15}
                animateOn="view"
                sequential={true}
                revealDirection="center"
                className="text-white/90"
                encryptedClassName="text-brand-400/70"
              />
            </div>
            <h1 className="text-4xl md:text-5xl font-semibold tracking-tight">
              ERP implementation for operational excellence
            </h1>
            <p className="text-lg text-gray-300">
              Design, implement and optimize ERP to streamline operations, improve
              visibility and enable scalable growth.
            </p>
            <div className="flex gap-3">
              <a href="#contact" className="px-5 py-3 rounded-xl bg-brand-500 text-white shadow-glow">
                Talk to an expert
              </a>
              <a href="#process" className="px-5 py-3 rounded-xl border border-white/10 glass">
                Our approach
              </a>
            </div>
          </div>
          <div className="rounded-2xl glass p-8">
            <div className="grid grid-cols-2 gap-6">
              <div className="col-span-2 flex items-center justify-center">
                <LogoImage />
              </div>
              <div>
                <div className="text-3xl font-semibold text-brand-400 drop-shadow-glow">30%</div>
                <div className="text-sm text-gray-400">Faster time to value</div>
              </div>
              <div>
                <div className="text-3xl font-semibold text-brand-400 drop-shadow-glow">99.9%</div>
                <div className="text-sm text-gray-400">Process reliability</div>
              </div>
              <div>
                <div className="text-3xl font-semibold text-brand-400 drop-shadow-glow">360°</div>
                <div className="text-sm text-gray-400">Operational visibility</div>
              </div>
              <div>
                <div className="text-3xl font-semibold text-brand-400 drop-shadow-glow">24/7</div>
                <div className="text-sm text-gray-400">Managed support</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
