import imgBlazarex from "@/assets/b6505861110d2a35b2b764cc806ab94081a10611.png";

const partners = Array.from({ length: 8 }, (_, index) => ({
  id: index,
  name: "Blazarex",
  logo: imgBlazarex,
}));

export function EcosystemPartnersSection() {
  const marqueePartners = [...partners, ...partners];
  const marqueeAnimation = { animation: "partners-pingpong-inline 20s linear infinite alternate", willChange: "transform" } as const;

  return (
    <section className="bg-white py-16 xs:py-20 sm:py-24 px-3 xs:px-4 sm:px-8 lg:px-[160px] m-0">
      <div className="max-w-[1600px] mx-auto text-center">
        <h2 className="font-['Inter_Tight'] font-bold text-[#20102b] mb-4 text-[36px] sm:text-[62px] md:text-[64px] xl:text-[82px] leading-[1.12] sm:leading-[1.05]">
          Ecosystem & Partners
        </h2>
        <p className="font-['Inter_Tight'] font-bold text-[#3b2c4a] text-sm xs:text-base sm:text-xl mb-2">
          LUSD is part of the Blazarex ecosystem.
        </p>
        <p className="font-['Inter_Tight'] text-[#5c4d67] text-sm xs:text-base sm:text-xl max-w-[640px] mx-auto mb-8 xs:mb-10 sm:mb-12 px-2">
          We work with banks, OTC operators, and tokenization platforms that build a bridge between cryptocurrency and fiat.
        </p>
      </div>

      <div className="relative mt-10 sm:mt-14 -mx-3 xs:-mx-4 sm:-mx-8 lg:-mx-[160px] overflow-hidden">
        {/* Edge fades to soften marquee entry/exit */}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-12 bg-gradient-to-r from-white to-white/0 z-10" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-12 bg-gradient-to-l from-white to-white/0 z-10" />

        <div className="relative flex items-center h-28 xs:h-32 sm:h-36">
          <div className="flex w-[200%] gap-4 sm:gap-6" style={marqueeAnimation}>
            {marqueePartners.map((partner, index) => (
              <div
                key={`track1-${partner.id}-${index}`}
                className="min-w-[180px] xs:min-w-[200px] sm:min-w-[220px] h-28 xs:h-32 sm:h-36 rounded-2xl bg-[#f5f3f7] flex items-center justify-center shadow-sm px-6"
              >
                <img src={partner.logo} alt={partner.name} className="w-full max-w-[120px] sm:max-w-[140px] opacity-80 filter grayscale" />
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes partners-pingpong-inline {
          0% { transform: translateX(-340%); }
          100% { transform: translateX(50%); }
        }
      `}</style>
    </section>
  );
}
