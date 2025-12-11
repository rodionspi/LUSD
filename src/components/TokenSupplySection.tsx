export function TokenSupplySection() {
  const stats = [
    { value: "5%", label: "SUSDE APY" },
    { value: "5%", label: "2025 AVG SUSDE APY" },
    { value: "$8.11B", label: "USDE SUPPLY" },
    { value: "$1.53B", label: "USDTB SUPPLY" },
    { value: "857K", label: "USERS" },
    { value: "24", label: "CHAINS" },
  ];

  return (
    <section className="relative bg-black rounded-[32px] py-16 xs:py-20 sm:py-24 px-3 xs:px-4 sm:px-8 lg:px-[160px] my-8">
      {/* Content */}
      <div className="max-w-[1600px] mx-auto">
        {/* Header */}
        <h2 className="font-['Inter_Tight'] font-bold text-center bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent mb-5 xs:mb-8 sm:mb-12 text-[40px] xs:text-[52px] sm:text-[72px] lg:text-[105px] leading-[1.12] sm:leading-[1.2]">
          Token Supply Overview
        </h2>

        {/* Price Display */}
        <div className="flex flex-wrap items-center justify-center gap-2 xs:gap-3 sm:gap-4 mb-6 xs:mb-8">
          <span className="font-['Inter_Tight'] font-bold text-white text-3xl sm:text-4xl lg:text-5xl tracking-tight">Life USD</span>
          <span className="font-['Inter_Tight'] font-bold text-white text-3xl sm:text-4xl lg:text-5xl tracking-tight">=</span>
          <span className="font-['Inter_Tight'] font-bold text-white text-3xl sm:text-4xl lg:text-5xl tracking-tight">$ 1.001</span>
        </div>

        {/* Description */}
        <div className="text-center mb-8 xs:mb-10 sm:mb-12 opacity-80 text-white max-w-[800px] mx-auto px-2">
          <p className="font-['Inter_Tight'] font-bold text-base xs:text-lg sm:text-xl mb-2">Transparency is the key to trust.</p>
          <p className="font-['Inter_Tight'] font-medium text-base xs:text-lg sm:text-xl">Every user can verify the data on the blockchain.</p>
        </div>

        <div className="flex justify-center mb-6 xs:mb-8 sm:mb-12">
          <button className="inline-flex w-full sm:w-auto items-center justify-center gap-2.5 px-8 xs:px-10 sm:px-16 py-4 xs:py-5 sm:py-6 rounded-full bg-gradient-to-r from-[#A40808] to-[#FB5D5F] border border-white/10 backdrop-blur-xl hover:opacity-90 transition-all">
            <span className="font-['Inter_Tight'] font-bold text-white text-lg sm:text-xl tracking-tight">View on Blockchain Explorer</span>
            <span className="font-['Inter_Tight'] font-bold text-white tracking-tight">→</span>
          </button>
        </div>

        {/* Stats Grid */}
        <div className="bg-gradient-to-br from-white/5 to-white/10 backdrop-blur-sm rounded-[32px] border border-white/10 p-5 xs:p-6 sm:p-10 lg:p-10 mb-6 xs:mb-8 mt-6 xs:mt-8 sm:mt-16">
          <div className="grid grid-cols-2 tablet:grid-cols-3 2xl:grid-cols-6 gap-5 xs:gap-6 sm:gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="flex flex-col items-center gap-3">
                <p className="font-['Inter_Tight'] font-bold bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent text-3xl xs:text-4xl sm:text-5xl lg:text-6xl xl:text-6xl tracking-tight text-center">
                  {stat.value}
                </p>
                <p className="font-['Inter_Tight'] font-bold bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent tracking-tight text-center whitespace-nowrap text-xs xs:text-sm sm:text-base">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
