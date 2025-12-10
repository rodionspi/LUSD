import imgImage45 from "@/assets/b0d33cb3afe826bbe730fb8fe9fdddf755cee226.png";

function DocumentCard({ 
  title, 
  size = "normal" 
}: { 
  title: string | React.ReactNode; 
  size?: "normal" | "large" 
}) {
  return (
    <div className={`relative backdrop-blur-xl bg-[rgba(255,255,255,0.04)] border border-[rgba(255,255,255,0.1)] rounded-[20px] p-12 overflow-hidden ${size === "large" ? "min-h-[652px]" : "min-h-[239px]"}`}>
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
        <h3 className="font-['Inter_Tight'] font-bold bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent text-[28px] tracking-tight mb-8">
          {title}
        </h3>

        {size === "large" && (
          <div className="flex-1 flex items-center justify-center mb-8">
            <img alt="" className="w-[366px] h-[334px] object-cover" src={imgImage45} />
          </div>
        )}

        {size === "normal" && (
          <div className="flex-1 flex items-center justify-end">
            <img alt="" className="w-[184px] h-[167px] object-cover" src={imgImage45} />
          </div>
        )}

        <button className="font-['Inter_Tight'] font-bold text-white underline decoration-solid tracking-tight hover:opacity-80 transition-opacity self-start">
          To explore the document →
        </button>
      </div>
    </div>
  );
}

export function LegalAuditSection() {
  return (
    <section className="relative py-24 px-4 lg:px-[160px]">
      <div className="max-w-[1600px] mx-auto">
        {/* Header */}
        <h2 className="font-['Inter_Tight'] font-bold text-[105px] leading-[1.2] text-center bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent mb-6">
          Legal & Audit
        </h2>

        <p className="font-['Inter_Tight'] font-normal text-center text-white text-xl tracking-tight mb-16 max-w-[466px] mx-auto">
          We openly publish all legal and technical documents to ensure full trust in Life USD.
        </p>

        {/* First Row - 3 small cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
          <DocumentCard title="First Method" size="normal" />
          <DocumentCard title="Second Method" size="normal" />
          <DocumentCard title="Additional Safety Features" size="normal" />
        </div>

        {/* Second Row - 3 large cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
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
          <DocumentCard 
            title="Issuer's registration documents" 
            size="large" 
          />
        </div>
      </div>
    </section>
  );
}
