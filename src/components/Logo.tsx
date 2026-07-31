export default function Logo({ size = 36 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg">
      <rect x="0" y="0" width="40" height="40" rx="10" fill="#0a0a0a" />
      <g transform="translate(20,20)">
        <path d="M0,-13 L2.5,-2.5 L13,0 L2.5,2.5 L0,13 L-2.5,2.5 L-13,0 L-2.5,-2.5 Z" fill="#22c55e" />
        <path d="M0,-9 L1.8,-1.8 L9,0 L1.8,1.8 L0,9 L-1.8,1.8 L-9,0 L-1.8,-1.8 Z" fill="#5eead4" opacity="0.7" />
      </g>
    </svg>
  );
}