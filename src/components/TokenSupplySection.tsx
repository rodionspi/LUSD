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
    <section className="relative bg-black rounded-[32px] py-24 px-4 lg:px-[160px] my-8">
      {/* Content */}
      <div className="max-w-[1600px] mx-auto">
        {/* Header */}
        <h2 className="font-['Inter_Tight'] font-bold text-center bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent mb-12">
          Token Supply Overview
        </h2>

        {/* Price Display */}
        <div className="flex items-center justify-center gap-2 mb-8">
          <span className="font-['Inter_Tight'] font-bold text-white text-5xl tracking-tight">Life USD</span>
          <span className="font-['Inter_Tight'] font-bold text-white text-5xl tracking-tight">=</span>
          <span className="font-['Inter_Tight'] font-bold text-white text-5xl tracking-tight">$ 1.001</span>
        </div>

        {/* Description */}
        <div className="text-center mb-12 opacity-80 text-white max-w-[800px] mx-auto">
          <p className="font-['Inter_Tight'] font-bold text-xl mb-2">Transparency is the key to trust.</p>
          <p className="font-['Inter_Tight'] font-medium text-xl">Every user can verify the data on the blockchain.</p>
        </div>

        {/* Stats Grid */}
        <div className="bg-gradient-to-br from-white/5 to-white/10 backdrop-blur-sm rounded-tl-[32px] rounded-tr-[32px] border border-white/10 p-12 mb-8">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="flex flex-col items-center gap-3">
                <p className="font-['Inter_Tight'] font-bold bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent text-7xl tracking-tight text-center">
                  {stat.value}
                </p>
                <p className="font-['Inter_Tight'] font-bold bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent tracking-tight text-center whitespace-nowrap">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Button */}
        <div className="flex justify-center">
          <button className="inline-flex items-center gap-2.5 px-16 py-8 rounded-full bg-gradient-to-r from-purple-600/20 to-blue-600/20 border border-white/10 backdrop-blur-xl hover:from-purple-600/30 hover:to-blue-600/30 transition-all">
            <span className="font-['Inter_Tight'] font-bold text-white text-xl tracking-tight">View on Blockchain Explorer</span>
            <span className="font-['Inter_Tight'] font-bold text-white tracking-tight">→</span>
          </button>
        </div>
      </div>
    </section>
  );
}
