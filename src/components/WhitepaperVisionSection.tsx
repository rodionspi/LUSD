import imgDocumentVisual from "@/assets/b0d33cb3afe826bbe730fb8fe9fdddf755cee226.png";

function WhitepaperCard({
  title,
  cta,
}: {
  title: string;
  cta: string;
}) {
  return (
    <div className="rounded-[24px] border border-[#f1f1f3] bg-white shadow-[0_20px_60px_rgba(6,5,14,0.08)] z-10 flex flex-row items-start gap-0 lg:gap-0 xl:gap-10 max-xs:min-w-[300px] h-[281px]">
      <div className="flex-1 flex flex-col items-start justify-between gap-4 sm:gap-6 h-full pt-6 pl-6 pb-6">
        <p className="font-['Inter_Tight'] font-bold text-[#08020f] text-left text-[22px] xs:text-[24px] sm:text-[28px] tracking-tight ">
          {title}
        </p>
        <button className="font-['Inter_Tight'] font-bold text-base text-left sm:text-lg hover:opacity-80 transition-opacity">
          {cta}
        </button>
      </div>
      <div className="flex-shrink-0 self-center xs:self-end sm:self-center md:self-end">
        <img alt="" className="w-[111px] h-[111px] sm:w-[159px] sm:h-[159px] lg:w-[238px] lg:h-[238px] 2xl:w-[285px] 2xl:h-[285px] object-cover" src={imgDocumentVisual} />
      </div>
    </div>
  );
}

export function WhitepaperVisionSection() {
  const documents = [
    {
      title: "Project's Whitepaper",
      cta: "Download Whitepaper →",
    },
    {
      title: "Detailed Presentation",
      cta: "View Presentation →",
    },
  ];

  return (
    <section className="relative rounded-t-4xl bg-[#f7f6fb] py-16 sm:py-24 px-4 md:px-[10px] lg:px-[20px] xl:px-[50px] 2xl:px-[160px] m-0">
      <div className="max-w-[1200px] mx-auto text-center">
        <h2 className="font-['Inter_Tight'] font-bold text-[#141214] mb-4 text-[36px] sm:text-[62px] md:text-[64px] xl:text-[82px] leading-[1.12] sm:leading-[1.2]">
          Whitepaper & Vision
        </h2>
        <p className="font-['Inter_Tight'] font-bold text-[#3b2c4a] text-[14px] sm:text-[16px] 2xl:text-[20px] mb-2">
          More than a token — a living payment infrastructure.
        </p>
        <p className="font-['Inter_Tight'] font-normal text-[#403A42] text-sm xs:text-base sm:text-xl tracking-tight mb-8 xs:mb-12 sm:mb-16 max-w-[760px] mx-auto px-2">
          Life AED is part of the Blazare ecosystem, building a global payment network where tokenization connects banks, businesses, and users.
        </p>
        <div className="max-xs:-mx-3 max-xs:px-3">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6 max-xs:flex max-xs:flex-nowrap max-xs:overflow-x-auto max-xs:snap-x max-xs:snap-mandatory">
            {documents.map((doc) => (
              <WhitepaperCard key={doc.title} title={doc.title} cta={doc.cta} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
