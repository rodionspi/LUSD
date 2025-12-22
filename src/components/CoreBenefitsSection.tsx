import imgImage46 from "@/assets/3cb2843f7fcda8586083ce9ee68a161a95651cc4.png";

function BenefitCard({ title, description, image }: { title: string | React.ReactNode; description: string | React.ReactNode; image: string }) {
  return (
    <div className="relative bg-white border border-[#f1f1f3] rounded-[20px] mx-auto sm:mx-0 p-4 sm:p-5 xl:p-8 overflow-hidden w-[288px] sm:w-auto min-h-[280px] sm:min-h-[320px] grid gap-2 xl:gap-8 grid-cols-1 sm:grid-cols-2 items-center">
      {/* Content */}
      <div className="relative z-10">
        <h3 className="font-['Inter_Tight'] font-bold text-[#08020f] text-[16px] sm:text-[20px] lg:text-[24px] 2xl:text-[28px] tracking-tight mb-3 xs:mb-4 sm:mb-6">
          {title}
        </h3>
        <div className="font-['Inter_Tight'] font-medium opacity-80 text-[#08020f] text-[14px] sm:text-[16px] 2xl:text-[20px] tracking-tight space-y-2">
          {description}
        </div>
      </div>

      {/* Image */}
      <div className="relative z-10 flex justify-center lg:justify-end">
        <img alt="" className="w-[207px] h-[207px] md:w-[139px] md:h-[139px] xl:w-[265px] xl:h-[265px] 2xl:w-[287px] 2xl:h-[287px] object-cover" src={image} />
      </div>
    </div>
  );
}

export function CoreBenefitsSection() {
  const benefits = [
    {
      title: "100% backed and fully transparent",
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
      title: "Neutral Jurisdiction",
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
    <section className="relative bg-[#f4f3f6] rounded-t-4xl py-16 sm:py-20 px-3 sm:px-4 lg:px-8 2xl:px-[120px] m-0">
      {/* Header */}
      <h2 className="font-['Inter_Tight'] font-bold text-center bg-gradient-to-r from-[#141214] to-[#403A42] bg-clip-text text-transparent mb-4 xs:mb-6 sm:mb-8 text-[36px] sm:text-[62px] md:text-[64px] xl:text-[82px] leading-[1.12] sm:leading-[1.2]">
        Core Benefits
      </h2>

      <p className="font-['Inter_Tight'] font-bold text-center opacity-80 text-[#08020f] text-[14px] lg:text-[16px] 2xl:text-[20px] tracking-tight mb-8 xs:mb-10 sm:mb-16 max-w-[800px] mx-auto px-2">
        Life AED connects the physical and digital sectors, e<span className="font-['Inter_Tight'] font-normal">nabling payments for export, import, and other transactions in cryptocurrency within the legal framework.</span>
      </p>

      {/* Benefits Grid */}
      <div className="max-xs:-mx-3 max-xs:px-3 w-full">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2 max-w-[1600px] mx-auto max-xs:flex max-xs:flex-nowrap max-xs:overflow-x-auto max-xs:snap-x max-xs:snap-mandatory">
          {benefits.map((benefit, index) => (
            <BenefitCard key={index} title={benefit.title} description={benefit.description} image={imgImage46} />
          ))}
        </div>
      </div>
    </section>
  );
}
