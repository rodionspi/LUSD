import imgDocumentVisual from "@/assets/b0d33cb3afe826bbe730fb8fe9fdddf755cee226.png";

function WhitepaperCard({
  title,
  description,
  cta,
}: {
  title: string;
  description: string;
  cta: string;
}) {
  return (
    <div className="rounded-[24px] border border-[#f1f1f3] bg-white shadow-[0_20px_60px_rgba(6,5,14,0.08)] p-8 flex flex-col lg:flex-row items-center gap-8">
      <div className="flex-1">
        <p className="font-['Inter_Tight'] font-bold text-[#08020f] text-[28px] tracking-tight mb-3">
          {title}
        </p>
        <p className="font-['Inter_Tight'] font-normal text-[#33313C] text-xl tracking-tight mb-6">
          {description}
        </p>
        <button className="font-['Inter_Tight'] font-bold text-xl text-[#A40808] hover:opacity-80 transition-opacity">
          {cta}
        </button>
      </div>
      <div className="shrink-0">
        <img alt="" className="w-[196px] h-[170px] object-cover" src={imgDocumentVisual} />
      </div>
    </div>
  );
}

export function WhitepaperVisionSection() {
  const documents = [
    {
      title: "Project's Whitepaper",
      description: "More than a token — a living payment infrastructure.",
      cta: "Download Whitepaper →",
    },
    {
      title: "Detailed Presentation",
      description: "Building a global payment network where tokenization connects banks, business, and users.",
      cta: "View Presentation →",
    },
  ];

  return (
    <section className="relative bg-[#f7f6fb] py-24 px-4 lg:px-[160px]">
      <div className="max-w-[1200px] mx-auto text-center">
        <h2 className="font-['Inter_Tight'] font-bold text-[105px] leading-[1.2] text-[#141214] mb-4">
          Whitepaper & Vision
        </h2>
        <p className="font-['Inter_Tight'] font-normal text-[#403A42] text-xl tracking-tight mb-16 max-w-[760px] mx-auto">
          Life AED is part of the Blazare ecosystem, building a global payment network where tokenization connects banks, businesses, and users.
        </p>
        <div className="grid grid-cols-2 gap-6">
          {documents.map((doc) => (
            <WhitepaperCard key={doc.title} title={doc.title} description={doc.description} cta={doc.cta} />
          ))}
        </div>
      </div>
    </section>
  );
}
