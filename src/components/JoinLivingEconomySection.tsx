export function JoinLivingEconomySection() {
  return (
    <section className="relative bg-black py-32 px-4 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(164,8,8,0.45),transparent_55%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_right,rgba(20,20,20,0.85),#050505)]" />
      <div className="relative z-10 max-w-[960px] mx-auto text-center">
        <p className="font-['Inter_Tight'] font-bold text-white text-[96px] leading-[1.05] mb-6">
          Join the <br className="hidden sm:block" />
          Living Economy.
        </p>
        <p className="font-['Inter_Tight'] font-normal text-white/70 text-xl tracking-tight mb-12">
          Connect to a new payment infrastructure where money lives on the blockchain.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button className="inline-flex items-center justify-center px-12 py-5 rounded-full text-white font-['Inter_Tight'] font-bold text-lg tracking-tight bg-gradient-to-r from-[#A40808] to-[#FB5D5F] shadow-[0_20px_40px_rgba(164,8,8,0.45)] hover:opacity-90 transition-opacity">
            Get Life AED →
          </button>
          <button className="inline-flex items-center justify-center px-12 py-5 rounded-full text-white font-['Inter_Tight'] font-bold text-lg tracking-tight bg-white/5 border border-white/10 hover:bg-white/10 transition-colors">
            Contact Team →
          </button>
        </div>
      </div>
    </section>
  );
}
