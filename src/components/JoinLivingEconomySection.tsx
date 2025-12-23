export function JoinLivingEconomySection() {
  return (
    <section className="relative rounded-t-4xl bg-[#050505] py-16 xs:py-20 sm:py-40 px-3 xs:px-4 sm:px-8 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(164,8,8,0.45),transparent_55%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_right,rgba(20,20,20,0.85),#050505)]" />
      <div className="relative z-10 max-w-[1200px] mx-auto text-center tablet:text-left">
        <div className="flex flex-col  xl:flex-col xl:items-center gap-20">
          <div className="flex-1 text-center justify-items-center">
            <p className="font-['Inter_Tight'] font-bold text-white text-[42px] xs:text-[52px] sm:text-[72px] lg:text-[110px] leading-[1.05] mb-4 sm:mb-6">
              Join the <br className="hidden sm:block" />
              Living Economy.
            </p>
            <p className="font-['Inter_Tight'] text-white font-bold text-[14px] sm:text-[16px] 2xl:text-[20px] tracking-tight mb-2 max-w-[640px] text-center">
              Connect to a new payment infrastructure
            </p>
            <p className="font-['Inter_Tight'] font-normal text-white/80 text-[14px] sm:text-[16px] 2xl:text-[20px] tracking-tight mb-8 sm:mb-10 max-w-[640px] text-center">
              where money lives on the blockchain.
            </p>
          </div>
          <div className="flex-1 flex flex-col sm:flex-row items-center tablet:items-start justify-center tablet:justify-end gap-4">
            <button className="inline-flex w-[222px] sm:w-[230px] lg:w-[241px] 2xl:w-[260px] h-[72px] sm:h-[86px] 2xl:h-[92px] items-center justify-center gap-2.5 px-10 sm:px-12 py-4 sm:py-5 rounded-full bg-gradient-to-r from-[#A40808] to-[#FB5D5F] border backdrop-blur-xl hover:opacity-90 transition-all">
              <span className="font-['Inter_Tight'] font-bold text-white text-[14px] sm:text-[16px] 2xl:text-[20px] tracking-tight">Get Life AED</span>
              <span className="font-['Inter_Tight'] font-bold text-white tracking-tight">→</span>
            </button>

            <button className="inline-flex w-[222px] sm:w-[230px] lg:w-[241px] 2xl:w-[260px] h-[72px] sm:h-[86px] 2xl:h-[92px] items-center justify-center gap-2.5 px-10 sm:px-12 py-4 sm:py-5 rounded-full border border-white/20 bg-white hover:bg-white/10 transition-all">
              <span className="font-['Inter_Tight'] font-bold text-[14px] sm:text-[16px] 2xl:text-[20px] tracking-tight bg-gradient-to-r from-[#A40808] to-[#E32829] bg-clip-text text-transparent">Contact Team</span>
              <span className="font-['Inter_Tight'] font-bold tracking-tight text-[#FB5D5F]">→</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
