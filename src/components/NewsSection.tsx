import imgImage44 from "@/assets/11755838e0c7cde25df33596c535574113991e60.png";

function NewsCard() {
  return (
    <div className="relative backdrop-blur-xl bg-[rgba(255,255,255,0.04)] border border-[rgba(255,255,255,0.1)] rounded-[20px] overflow-hidden min-h-[360px] xs:min-h-[420px] sm:min-h-[520px] lg:min-h-[652px] max-xs:min-w-[260px]">
      {/* Gradient Blob */}
      <div className="absolute -top-64 left-32 w-[443px] h-[443px]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1143 1143">
          <g filter="url(#filter0_f_news)" opacity="0.08">
            <circle cx="571.5" cy="571.5" fill="var(--fill-0, white)" r="221.5" />
          </g>
          <defs>
            <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="1143" id="filter0_f_news" width="1143" x="0" y="0">
              <feFlood floodOpacity="0" result="BackgroundImageFix" />
              <feBlend in="SourceGraphic" in2="BackgroundImageFix" mode="normal" result="shape" />
              <feGaussianBlur result="effect1_foregroundBlur_news" stdDeviation="175" />
            </filter>
          </defs>
        </svg>
      </div>

      <div className="relative z-10 p-8 sm:p-10 lg:p-12 flex flex-col h-full">
        {/* Image */}
        <div className="bg-white rounded-[24px] overflow-hidden mb-6 xs:mb-8">
          <img alt="" className="w-full h-[180px] xs:h-[200px] sm:h-[260px] lg:h-[280px] object-cover" src={imgImage44} />
        </div>

        {/* Content */}
        <div className="flex-1 flex flex-col">
          <h3 className="font-['Inter_Tight'] font-bold bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent text-[22px] xs:text-[24px] sm:text-[28px] tracking-tight mb-3 xs:mb-4 sm:mb-6">
            Headline
          </h3>

          <p className="font-['Inter_Tight'] font-normal text-white text-sm xs:text-base sm:text-xl tracking-tight mb-5 xs:mb-6 sm:mb-8 flex-1">
            Новости, обновления, движение средств и рыночная активность Life AED в реальном времени.
          </p>

          <button className="font-['Inter_Tight'] font-bold text-white underline decoration-solid tracking-tight hover:opacity-80 transition-opacity self-start">
            To explore the document →
          </button>
        </div>
      </div>
    </div>
  );
}

export function NewsSection() {
  return (
    <section className="relative py-16 xs:py-20 sm:py-24 px-3 xs:px-4 sm:px-8 lg:px-[160px]">
      <div className="max-w-[1600px] mx-auto">
        {/* Header */}
        <h2 className="font-['Inter_Tight'] font-bold text-center bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent mb-6 xs:mb-10 sm:mb-16 text-[40px] xs:text-[52px] sm:text-[72px] lg:text-[105px] leading-[1.12] sm:leading-[1.2]">
          News & Transparency
        </h2>

        {/* News Grid */}
        <div className="max-xs:-mx-3 max-xs:px-3">
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5 sm:gap-6 max-xs:flex max-xs:flex-nowrap max-xs:overflow-x-auto max-xs:snap-x max-xs:snap-mandatory">
            <NewsCard />
            <NewsCard />
            <NewsCard />
          </div>
        </div>
      </div>
    </section>
  );
}
