import imgImage46 from "figma:asset/3cb2843f7fcda8586083ce9ee68a161a95651cc4.png";

function BenefitCard({ title, description, image }: { title: string | React.ReactNode; description: string | React.ReactNode; image: string }) {
  return (
    <div className="relative bg-[#f4f3f6] border border-[#f9f9f9] rounded-[20px] p-12 overflow-hidden min-h-[326px] flex flex-col">
      {/* Gradient Blob */}
      <div className="absolute -bottom-32 -left-32 w-[443px] h-[443px] opacity-8">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1143 1143">
          <g filter="url(#filter0_f_benefit)" opacity="0.08">
            <circle cx="571.5" cy="571.5" fill="url(#paint0_linear_benefit)" r="221.5" />
          </g>
          <defs>
            <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="1143" id="filter0_f_benefit" width="1143" x="0" y="0">
              <feFlood floodOpacity="0" result="BackgroundImageFix" />
              <feBlend in="SourceGraphic" in2="BackgroundImageFix" mode="normal" result="shape" />
              <feGaussianBlur result="effect1_foregroundBlur_benefit" stdDeviation="175" />
            </filter>
            <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_benefit" x1="350" x2="793" y1="350" y2="793">
              <stop stopColor="#E2B9EB" />
              <stop offset="0.5" stopColor="#ECECF8" />
              <stop offset="1" stopColor="#B3E1EE" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* Content */}
      <div className="relative z-10 flex-1">
        <h3 className="font-['Inter_Tight'] font-bold text-[#08020f] text-[28px] tracking-tight mb-6">
          {title}
        </h3>
        <div className="font-['Inter_Tight'] font-medium opacity-80 text-[#08020f] text-xl tracking-tight mb-8">
          {description}
        </div>
      </div>

      {/* Image */}
      <div className="relative z-10 flex justify-center lg:justify-end mt-auto">
        <img alt="" className="w-[305px] h-[305px] object-cover" src={image} />
      </div>
    </div>
  );
}

export function CoreBenefitsSection() {
  const benefits = [
    {
      title: (
        <>
          100% backed <br />
          and fully transparent
        </>
      ),
      description: (
        <>
          <p className="font-['Inter_Tight'] font-bold mb-2">LUSD maintains a strict 1:1 reserve ratio,</p>
          <p>
            with all backing funds held in regulated financial institutions. We provide{" "}
            <span className="font-['Inter_Tight'] font-bold">a weekly report of total assets</span> and reserves.
          </p>
        </>
      ),
    },
    {
      title: "Fast Incident Support",
      description: (
        <>
          <p className="mb-2">
            We respond instantly and <span className="font-['Inter_Tight'] font-bold">can quickly resolve emerging issues.</span>
          </p>
          <p>In case of fraud or theft, we can promptly block compromised assets</p>
        </>
      ),
    },
    {
      title: (
        <>
          Neutral <br />
          Jurisdiction
        </>
      ),
      description: (
        <>
          <p className="mb-2">Reserves are held</p>
          <p className="mb-2">
            in UAE banks, <span className="font-['Inter_Tight'] font-bold">avoiding U.S.</span>
          </p>
          <p className="font-['Inter_Tight'] font-bold">political and regulatory risks</p>
        </>
      ),
    },
    {
      title: "Legal International Settlements",
      description: (
        <>
          <p className="mb-2">Life USD enables businesses</p>
          <p className="mb-2">
            to conduct <span className="font-['Inter_Tight'] font-bold">crypto payments</span>
          </p>
          <p className="font-['Inter_Tight'] font-bold">with full legal protection.</p>
        </>
      ),
    },
  ];

  return (
    <section className="relative bg-white rounded-[32px] py-24 px-4 lg:px-[160px] my-8">
      {/* Header */}
      <h2 className="font-['Inter_Tight'] font-bold text-center bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent mb-8">
        Core Benefits
      </h2>

      <p className="font-['Inter_Tight'] font-bold text-center opacity-80 text-[#08020f] text-xl tracking-tight mb-16 max-w-[800px] mx-auto">
        Life AED connects the physical and digital sectors, e<span className="font-['Inter_Tight'] font-normal">nabling payments for export, import, and other transactions in cryptocurrency within the legal framework.</span>
      </p>

      {/* Benefits Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 max-w-[1600px] mx-auto">
        {benefits.map((benefit, index) => (
          <BenefitCard key={index} title={benefit.title} description={benefit.description} image={imgImage46} />
        ))}
      </div>
    </section>
  );
}
