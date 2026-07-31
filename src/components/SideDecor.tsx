export default function SideDecor() {
  return (
    <div className="fixed inset-0 -z-10 pointer-events-none hidden lg:block">
      <div className="absolute left-4 top-1/2 -translate-y-1/2 -rotate-90 origin-left">
        <span className="text-green-500/25 font-mono text-xs tracking-[0.3em]">
          MRIDULPUROHIT.COM // BUILD_2026
        </span>
      </div>
      <div className="absolute right-4 top-1/2 -translate-y-1/2 rotate-90 origin-right">
        <span className="text-green-500/25 font-mono text-xs tracking-[0.3em]">
          STATUS: ONLINE // v1.0.0
        </span>
      </div>
      <div className="absolute left-8 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-green-500/15 to-transparent"></div>
      <div className="absolute right-8 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-green-500/15 to-transparent"></div>
    </div>
  );
}