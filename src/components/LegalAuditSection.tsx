import imgImage45 from "@/assets/b0d33cb3afe826bbe730fb8fe9fdddf755cee226.png";

function DocumentCard({
  title,
  size = "normal",
}: {
  title: string | React.ReactNode;
  size?: "normal" | "large";
}) {
  return (
    <div
      className={`relative backdrop-blur-xl bg-[rgba(255,255,255,0.04)] border border-[rgba(255,255,255,0.1)] rounded-[20px] p-6 xs:p-8 sm:p-10 lg:p-12 overflow-hidden max-xs:min-w-[260px] ${size === "large" ? "min-h-[360px] xs:min-h-[420px] sm:min-h-[520px] lg:min-h-[652px]" : "min-h-[200px]"}`}
    >
      {/* Gradient Blob */}
      <div className="absolute -top-64 left-32 w-[443px] h-[443px]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1143 1143">
          <g filter="url(#filter0_f_legal)" opacity="0.08">
            <circle cx="571.5" cy="571.5" fill="var(--fill-0, white)" r="221.5" />
          </g>
          <defs>
            <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="1143" id="filter0_f_legal" width="1143" x="0" y="0">
              <feFlood floodOpacity="0" result="BackgroundImageFix" />
              <feBlend in="SourceGraphic" in2="BackgroundImageFix" mode="normal" result="shape" />
              <feGaussianBlur result="effect1_foregroundBlur_legal" stdDeviation="175" />
            </filter>
          </defs>
        </svg>
      </div>

      <div className="relative z-10 flex flex-col h-full">
        <h3 className="font-['Inter_Tight'] font-bold bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent text-[22px] xs:text-[24px] sm:text-[28px] tracking-tight mb-4 xs:mb-6 sm:mb-8">
          {title}
        </h3>

        {size === "large" && (
          <div className="flex-1 flex items-center justify-center mb-6 sm:mb-8">
            <img alt="" className="w-[220px] h-[200px] sm:w-[320px] sm:h-[280px] lg:w-[366px] lg:h-[334px] object-cover" src={imgImage45} />
          </div>
        )}

        {size === "normal" && (
          <div className="flex-1 flex items-center justify-center lg:justify-end">
            <img alt="" className="w-[140px] h-[130px] sm:w-[180px] sm:h-[165px] object-cover" src={imgImage45} />
          </div>
        )}

        <button className="font-['Inter_Tight'] font-bold text-white underline decoration-solid tracking-tight hover:opacity-80 transition-opacity self-start text-sm xs:text-base">
          To explore the document →
        </button>
      </div>
    </div>
  );
}

export function LegalAuditSection() {
  return (
    <section className="relative rounded-t-4xl bg-black py-16 xs:py-20 sm:py-24 px-3 xs:px-4 sm:px-8 lg:px-[160px]">
      <div className="max-w-[1600px] mx-auto">
        {/* Header */}
        <h2 className="font-['Inter_Tight'] font-bold text-center bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent mb-5 xs:mb-6 text-[40px] xs:text-[52px] sm:text-[72px] lg:text-[105px] leading-[1.12] sm:leading-[1.2]">
          Legal & Audit
        </h2>

        <p className="font-['Inter_Tight'] font-normal text-center text-white text-sm xs:text-base sm:text-xl tracking-tight mb-10 xs:mb-12 sm:mb-16 max-w-[500px] mx-auto px-2">
          We openly publish all legal and technical documents to ensure full trust in Life USD.
        </p>

        {/* Cards */}
        <div className="max-xs:-mx-3 max-xs:px-3">
          <div className="grid grid-cols-1 2xl:grid-cols-3 gap-5 sm:gap-6 max-xs:flex max-xs:flex-nowrap max-xs:overflow-x-auto max-xs:snap-x max-xs:snap-mandatory">
            <DocumentCard
              title={
                <>
                  Smart Contract <br />
                  Audit Report
                </>
              }
              size="large"
            />
            <DocumentCard
              title={
                <>
                  Legal <br />
                  Opinion (UAE)
                </>
              }
              size="large"
            />
            <DocumentCard title="Issuer's registration documents" size="large" />
          </div>
        </div>
      </div>
    </section>
  );
}
