import imgBlazarex from "@/assets/a06ed4c12e5da47795392b5660811c425039a5c1.png";

const partners = Array.from({ length: 6 }, (_, index) => ({
  id: index,
  name: "Blazarex",
  logo: imgBlazarex,
}));

export function EcosystemPartnersSection() {
  return (
    <section className="bg-white py-24 px-4 lg:px-[160px]">
      <div className="max-w-[1600px] mx-auto text-center">
        <h2 className="font-['Inter_Tight'] font-bold text-[105px] leading-none text-[#20102b] mb-4">
          Ecosystem & Partners
        </h2>
        <p className="font-['Inter_Tight'] font-bold text-[#3b2c4a] text-xl mb-2">
          LUSD is part of the Blazarex ecosystem.
        </p>
        <p className="font-['Inter_Tight'] text-[#5c4d67] text-xl max-w-[640px] mx-auto">
          We work with banks, OTC operators, and tokenization platforms that build a bridge between cryptocurrency and fiat.
        </p>

        <div className="grid grid-cols-5 gap-6">
            {[...Array(5)].map((_, i) => (
                <div
                    key={i}
                    className="w-full h-40 rounded-2xl bg-[#f5f3f7] flex items-center justify-center shadow-sm"
                    >
                    <img
                    src="/blazarex-logo.svg"
                    alt="Blazarex"
                    className="w-28 opacity-80"
                    />
                </div>
            ))}
        </div>
      </div>
    </section>
  );
}
