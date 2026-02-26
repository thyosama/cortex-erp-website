import Image from "next/image";
import Logo from "@/components/Logo";

export default function LogoImage() {
  return (
    <div className="relative">
      <div className="absolute -inset-12 rounded-full blur-2xl opacity-30" style={{ background: "radial-gradient(closest-side, rgba(18,168,255,0.5), transparent 70%)" }} />
      <Image
        src="/cortex_logo_transparent.png"
        alt="Cortex logo"
        width={1132}
        height={670}
        className="relative drop-shadow-glow"
        priority
        unoptimized
      />
      <noscript>
        <Logo />
      </noscript>
    </div>
  );
}
