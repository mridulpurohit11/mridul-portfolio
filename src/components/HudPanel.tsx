export default function HudPanel({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`relative border border-cyan-500/20 bg-neutral-950/60 backdrop-blur-sm rounded-lg p-6 ${className || ""}`}>
      <span className="absolute -top-px -left-px w-4 h-4 border-t-2 border-l-2 border-cyan-400 rounded-tl-lg"></span>
      <span className="absolute -top-px -right-px w-4 h-4 border-t-2 border-r-2 border-cyan-400 rounded-tr-lg"></span>
      <span className="absolute -bottom-px -left-px w-4 h-4 border-b-2 border-l-2 border-cyan-400 rounded-bl-lg"></span>
      <span className="absolute -bottom-px -right-px w-4 h-4 border-b-2 border-r-2 border-cyan-400 rounded-br-lg"></span>
      <div className="absolute inset-0 rounded-lg shadow-[inset_0_0_20px_rgba(34,211,238,0.05)] pointer-events-none"></div>
      {children}
    </div>
  );
}