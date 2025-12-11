import imgImage45 from "@/assets/b0d33cb3afe826bbe730fb8fe9fdddf755cee226.png";

function MethodCard({ title, description }: { title: string; description: string }) {
  return (
    <div className="relative backdrop-blur-xl bg-[rgba(255,255,255,0.04)] border border-[rgba(255,255,255,0.1)] rounded-[20px] p-6 xs:p-8 sm:p-10 lg:p-12 min-h-[220px] xs:min-h-[239px] overflow-hidden max-xs:min-w-[240px]">
      {/* Gradient Blob */}
      <div className="absolute -top-64 left-32 w-[443px] h-[443px] opacity-8">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1143 1143">
          <g filter="url(#filter0_f_method)" opacity="0.08">
            <circle cx="571.5" cy="571.5" fill="url(#paint0_linear_method)" r="221.5" />
          </g>
          <defs>
            <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="1143" id="filter0_f_method" width="1143" x="0" y="0">
              <feFlood floodOpacity="0" result="BackgroundImageFix" />
              <feBlend in="SourceGraphic" in2="BackgroundImageFix" mode="normal" result="shape" />
              <feGaussianBlur result="effect1_foregroundBlur_method" stdDeviation="175" />
            </filter>
            <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_method" x1="350" x2="793" y1="350" y2="793">
              <stop stopColor="#E2B9EB" />
              <stop offset="0.5" stopColor="#ECECF8" />
              <stop offset="1" stopColor="#B3E1EE" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      <div className="relative z-10 flex flex-col sm:flex-row items-center sm:items-start justify-between gap-5 xs:gap-6 sm:gap-8 text-center sm:text-left">
        <div className="flex-1">
          <h3 className="font-['Inter_Tight'] font-bold bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent text-[22px] xs:text-[24px] sm:text-[28px] tracking-tight mb-3 xs:mb-4 sm:mb-6">
            {title}
          </h3>
          <button className="font-['Inter_Tight'] font-bold text-white underline decoration-solid tracking-tight hover:opacity-80 transition-opacity">
            Explore→
          </button>
        </div>
        <div className="flex-shrink-0">
          <img alt="" className="w-[150px] h-[130px] xs:w-[160px] xs:h-[145px] sm:w-[184px] sm:h-[167px] object-cover" src={imgImage45} />
        </div>
      </div>
    </div>
  );
}

export function SecureTransferSection() {
  const methods = [
    { title: "First Method", description: "Explore→" },
    { title: "Second Method", description: "Explore→" },
    { title: "Additional Safety Features", description: "Explore→" },
  ];

  return (
    <section className="relative py-16 xs:py-20 sm:py-24 px-3 xs:px-4 sm:px-8 lg:px-[160px]">
      <div className="max-w-[1600px] mx-auto">
        {/* Header */}
        <h2 className="font-['Inter_Tight'] font-bold text-center bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent mb-4 xs:mb-6 text-[40px] xs:text-[52px] sm:text-[72px] lg:text-[105px] leading-[1.12] sm:leading-[1.2]">
          Secure Transfer System (STS)
        </h2>

        <p className="font-['Inter_Tight'] font-normal text-center text-white text-sm xs:text-base sm:text-xl tracking-tight mb-8 xs:mb-12 sm:mb-16 max-w-[420px] mx-auto px-2">
          <span className="font-['Inter_Tight'] font-bold">Our system ensures zero risk</span> of losing funds during transfers.
        </p>

        {/* Methods Grid */}
        <div className="max-xs:-mx-3 max-xs:px-3">
          <div className="grid grid-cols-1 sm:grid-cols-2 2xl:grid-cols-3 gap-5 sm:gap-6 max-xs:flex max-xs:flex-nowrap max-xs:overflow-x-auto max-xs:snap-x max-xs:snap-mandatory">
            {methods.map((method, index) => (
              <MethodCard key={index} title={method.title} description={method.description} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
