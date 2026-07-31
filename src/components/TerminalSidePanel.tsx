export default function TerminalSidePanel() {
  return (
    <div className="hidden lg:block rounded-xl border border-green-500/20 bg-black/60 overflow-hidden">
      <div className="flex items-center gap-2 px-4 py-3 border-b border-green-500/10">
        <span className="w-3 h-3 rounded-full bg-red-500/60"></span>
        <span className="w-3 h-3 rounded-full bg-yellow-500/60"></span>
        <span className="w-3 h-3 rounded-full bg-green-500/60"></span>
        <span className="ml-3 text-neutral-500 text-xs font-mono">contact.sh</span>
      </div>
      <div className="p-5 font-mono text-sm text-green-400 leading-relaxed">
        <p>$ whoami</p>
        <p className="text-neutral-400 mb-3">mridul_krishna_purohit</p>
        <p>$ status</p>
        <p className="text-neutral-400 mb-3">available_for_freelance: true</p>
        <p>$ response_time</p>
        <p className="text-neutral-400 mb-3">~24 hours</p>
        <p>$ send_message<span className="animate-pulse">_</span></p>
      </div>
    </div>
  );
}