export default function HeroGraphic() {
  return (
    <svg
      className="absolute right-0 top-1/2 -translate-y-1/2 w-[500px] h-[500px] opacity-40 pointer-events-none hidden lg:block"
      viewBox="0 0 400 400"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <circle cx="200" cy="200" r="150" stroke="url(#g1)" strokeWidth="1" opacity="0.5" />
      <circle cx="200" cy="200" r="110" stroke="url(#g1)" strokeWidth="1" opacity="0.4" />
      <circle cx="200" cy="200" r="70" stroke="url(#g1)" strokeWidth="1" opacity="0.6" />

      <line x1="200" y1="50" x2="200" y2="90" stroke="#22d3ee" strokeWidth="1.5" opacity="0.6" />
      <line x1="350" y1="200" x2="310" y2="200" stroke="#a855f7" strokeWidth="1.5" opacity="0.6" />
      <line x1="200" y1="350" x2="200" y2="310" stroke="#22d3ee" strokeWidth="1.5" opacity="0.6" />
      <line x1="50" y1="200" x2="90" y2="200" stroke="#a855f7" strokeWidth="1.5" opacity="0.6" />

      <line x1="90" y1="90" x2="130" y2="130" stroke="#a855f7" strokeWidth="1" opacity="0.4" />
      <line x1="310" y1="90" x2="270" y2="130" stroke="#22d3ee" strokeWidth="1" opacity="0.4" />
      <line x1="90" y1="310" x2="130" y2="270" stroke="#22d3ee" strokeWidth="1" opacity="0.4" />
      <line x1="310" y1="310" x2="270" y2="270" stroke="#a855f7" strokeWidth="1" opacity="0.4" />

      <circle cx="200" cy="50" r="4" fill="#22d3ee" />
      <circle cx="350" cy="200" r="4" fill="#a855f7" />
      <circle cx="200" cy="350" r="4" fill="#22d3ee" />
      <circle cx="50" cy="200" r="4" fill="#a855f7" />
      <circle cx="90" cy="90" r="3" fill="#a855f7" opacity="0.7" />
      <circle cx="310" cy="90" r="3" fill="#22d3ee" opacity="0.7" />
      <circle cx="90" cy="310" r="3" fill="#22d3ee" opacity="0.7" />
      <circle cx="310" cy="310" r="3" fill="#a855f7" opacity="0.7" />

      <circle cx="200" cy="200" r="45" stroke="url(#g1)" strokeWidth="2" fill="rgba(168,85,247,0.05)" />
      <path d="M185 190 L215 190 M185 200 L215 200 M185 210 L215 210" stroke="#22d3ee" strokeWidth="1.5" opacity="0.7" />

      <defs>
        <linearGradient id="g1" x1="0" y1="0" x2="400" y2="400">
          <stop offset="0%" stopColor="#a855f7" />
          <stop offset="100%" stopColor="#22d3ee" />
        </linearGradient>
      </defs>
    </svg>
  );
}