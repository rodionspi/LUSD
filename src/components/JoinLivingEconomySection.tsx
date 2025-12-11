export function JoinLivingEconomySection() {
  return (
    <section className="relative bg-black py-24 px-4 sm:px-8 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(164,8,8,0.45),transparent_55%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_right,rgba(20,20,20,0.85),#050505)]" />
      <div className="relative z-10 max-w-[960px] mx-auto text-center">
        <p className="font-['Inter_Tight'] font-bold text-white text-[48px] sm:text-[72px] lg:text-[110px] leading-[1.05] mb-4 sm:mb-6">
          Join the <br className="hidden sm:block" />
          Living Economy.
        </p>
        <p className="font-['Inter_Tight'] text-white font-bold text-base sm:text-xl tracking-tight mb-2 max-w-[640px] mx-auto">
          Connect to a new payment infrastructure
        </p>
        <p className="font-['Inter_Tight'] font-normal text-white/80 text-base sm:text-xl tracking-tight mb-10 sm:mb-12 max-w-[640px] mx-auto">
          where money lives on the blockchain.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button className="inline-flex w-full sm:w-auto items-center justify-center gap-2.5 px-12 py-5 rounded-full bg-gradient-to-r from-[#A40808] to-[#FB5D5F] border border-white/10 backdrop-blur-xl hover:opacity-90 transition-all">
            <span className="font-['Inter_Tight'] font-bold text-white text-lg sm:text-xl tracking-tight">Get Life AED</span>
            <span className="font-['Inter_Tight'] font-bold text-white tracking-tight">→</span>
          </button>

          <button className="inline-flex w-full sm:w-auto items-center justify-center gap-2.5 px-12 py-5 rounded-full border border-white/20 bg-white/5 hover:bg-white/10 transition-all">
            <span className="font-['Inter_Tight'] font-bold text-lg sm:text-xl tracking-tight bg-gradient-to-r from-[#A40808] to-[#E32829] bg-clip-text text-transparent">Contact Team</span>
            <span className="font-['Inter_Tight'] font-bold tracking-tight text-[#FB5D5F]">→</span>
          </button>
        </div>
      </div>
    </section>
  );
}
