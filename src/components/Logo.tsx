export default function Logo({ size = "text-5xl" }: { size?: string }) {
  return (
    <div className={`font-semibold tracking-wider ${size}`}>
      <span className="text-white">CORTE</span>
      <span className="accent-x drop-shadow-glow">X</span>
    </div>
  );
}
