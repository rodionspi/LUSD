import imgBlazarex from "@/assets/a06ed4c12e5da47795392b5660811c425039a5c1.png";

const partners = Array.from({ length: 8 }, (_, index) => ({
  id: index,
  name: "Blazarex",
  logo: imgBlazarex,
}));

export function EcosystemPartnersSection() {
  return (
    <section className="bg-white py-24 px-4 sm:px-8 lg:px-[160px]">
      <div className="max-w-[1600px] mx-auto text-center">
        <h2 className="font-['Inter_Tight'] font-bold text-[#20102b] mb-4 text-[48px] sm:text-[72px] lg:text-[105px] leading-[1.15] sm:leading-[1.05]">
          Ecosystem & Partners
        </h2>
        <p className="font-['Inter_Tight'] font-bold text-[#3b2c4a] text-base sm:text-xl mb-2">
          LUSD is part of the Blazarex ecosystem.
        </p>
        <p className="font-['Inter_Tight'] text-[#5c4d67] text-base sm:text-xl max-w-[640px] mx-auto mb-12">
          We work with banks, OTC operators, and tokenization platforms that build a bridge between cryptocurrency and fiat.
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 sm:gap-6">
          {partners.map((partner) => (
            <div
              key={partner.id}
              className="w-full h-32 sm:h-36 rounded-2xl bg-[#f5f3f7] flex items-center justify-center shadow-sm"
            >
              <img src={partner.logo} alt={partner.name} className="w-24 sm:w-28 opacity-80" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
