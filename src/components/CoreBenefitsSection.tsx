import imgImage46 from "@/assets/3cb2843f7fcda8586083ce9ee68a161a95651cc4.png";

function BenefitCard({ title, description, image }: { title: string | React.ReactNode; description: string | React.ReactNode; image: string }) {
  return (
    <div className="relative bg-white border border-[#f1f1f3] rounded-[20px] p-5 xs:p-6 sm:p-10 lg:p-12 overflow-hidden min-h-[280px] xs:min-h-[320px] grid gap-5 xs:gap-6 lg:gap-8 grid-cols-1 lg:grid-cols-[minmax(0,1fr)_280px] items-center max-xs:min-w-[260px]">
      {/* Content */}
      <div className="relative z-10">
        <h3 className="font-['Inter_Tight'] font-bold text-[#08020f] text-[20px] xs:text-[24px] sm:text-[28px] tracking-tight mb-3 xs:mb-4 sm:mb-6">
          {title}
        </h3>
        <div className="font-['Inter_Tight'] font-medium opacity-80 text-[#08020f] text-sm xs:text-base sm:text-xl tracking-tight space-y-2">
          {description}
        </div>
      </div>

      {/* Image */}
      <div className="relative z-10 flex justify-center lg:justify-end">
        <img alt="" className="w-[180px] h-[180px] xs:w-[220px] xs:h-[220px] sm:w-[260px] sm:h-[260px] lg:w-[305px] lg:h-[305px] object-cover" src={image} />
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
    <section className="relative bg-[#f4f3f6] rounded-[32px] py-16 xs:py-20 sm:py-24 px-3 xs:px-4 sm:px-8 lg:px-[160px] my-8">
      {/* Header */}
      <h2 className="font-['Inter_Tight'] font-bold text-center bg-gradient-to-r from-[#141214] to-[#403A42] bg-clip-text text-transparent mb-4 xs:mb-6 sm:mb-8 text-[40px] xs:text-[48px] sm:text-[72px] lg:text-[105px] leading-[1.12] sm:leading-[1.2]">
        Core Benefits
      </h2>

      <p className="font-['Inter_Tight'] font-bold text-center opacity-80 text-[#08020f] text-sm xs:text-base sm:text-xl tracking-tight mb-8 xs:mb-10 sm:mb-16 max-w-[800px] mx-auto px-2">
        Life AED connects the physical and digital sectors, e<span className="font-['Inter_Tight'] font-normal">nabling payments for export, import, and other transactions in cryptocurrency within the legal framework.</span>
      </p>

      {/* Benefits Grid */}
      <div className="max-xs:-mx-3 max-xs:px-3">
        <div className="grid grid-cols-1 2xl:grid-cols-2 gap-5 sm:gap-6 max-w-[1600px] mx-auto max-xs:flex max-xs:flex-nowrap max-xs:overflow-x-auto max-xs:snap-x max-xs:snap-mandatory">
          {benefits.map((benefit, index) => (
            <BenefitCard key={index} title={benefit.title} description={benefit.description} image={imgImage46} />
          ))}
        </div>
      </div>
    </section>
  );
}
