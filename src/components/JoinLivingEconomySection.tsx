export function JoinLivingEconomySection() {
  return (
    <section className="relative bg-black h-[1200px] overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(164,8,8,0.45),transparent_55%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_right,rgba(20,20,20,0.85),#050505)]" />
      <div className="relative z-10 max-w-[1200px] mx-auto text-center mt-[15%] px-4">
        <p className="font-['Inter_Tight'] font-bold text-white text-[142px] leading-[1.05] mb-6">
          <span>Join the</span><br /> 
          Living Economy.
        </p>
        <p className="font-['Inter_Tight']  text-white font-bold text-xl tracking-tight mb-3 max-w-[640px] mx-auto">
          Connect to a new payment infrastructure
        </p>
        <p className="font-['Inter_Tight'] font-normal text-white text-xl tracking-tight mb-16 max-w-[640px] mx-auto">
          where money lives on the blockchain.
        </p>
        <div className="flex flex-row items-center justify-center gap-4">
          <button className="inline-flex items-center gap-2.5 px-16 py-8 rounded-full bg-gradient-to-r from-[#A40808] to-[#FB5D5F] border border-white/10 backdrop-blur-xl hover:from-[#A40808]/30 hover:to-[#FB5D5F]/30 transition-all">
            <span className="font-['Inter_Tight'] font-bold text-white text-xl tracking-tight">Get Life AED</span>
            <span className="font-['Inter_Tight'] font-bold text-white tracking-tight">→</span>
          </button>

            <button className="inline-flex items-center gap-2.5 px-16 py-8 rounded-full bg-gradient-to-r from-[#A40808]/30 to-[#FB5D5F]/30 border border-white/10 backdrop-blur-xl transition-all opacity-100">
            <span className="font-['Inter_Tight'] font-bold text-xl tracking-tight bg-gradient-to-r from-[#A40808] to-[#E32829] bg-clip-text text-transparent">Contact Team</span>
            <span className="font-['Inter_Tight'] font-bold tracking-tight text-[#FB5D5F]">→</span>
            </button>
        </div>
      </div>
    </section>
  );
}
