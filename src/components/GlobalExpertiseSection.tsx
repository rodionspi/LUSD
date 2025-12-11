import imgImage47 from "@/assets/322b105e1aed9e76761e74cae8947fb5d222d948.png";
import imgImage48 from "@/assets/11c1e2d6b8be44a0338e840e11dc0757ff4b220c.png";
import imgImage49 from "@/assets/a06ed4c12e5da47795392b5660811c425039a5c1.png";
import imgImage50 from "@/assets/6ec9acda50fc3062ec28233f6567133ba1248650.png";
import imgImage51 from "@/assets/e7e22ccb3058dab66ff3a6d7b91de939873d4815.png";

function ExpertiseCard({
  company,
  description,
  logo,
}: {
  company: string | React.ReactNode;
  description: string;
  logo: string;
}) {
  return (
    <div className="border-b border-[rgba(255,255,255,0.2)] py-6 xs:py-8 flex items-center gap-4 xs:gap-6">
      <img alt="" className="w-[44px] h-[44px] xs:w-[52px] xs:h-[52px] object-cover flex-shrink-0" src={logo} />
      <div className="flex-1">
        <h4 className="font-['Inter_Tight'] font-bold bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent text-[22px] xs:text-[24px] sm:text-[28px] tracking-tight mb-1 xs:mb-2">
          {company}
        </h4>
        <p className="font-['Inter_Tight'] font-medium opacity-80 text-white text-sm xs:text-base sm:text-xl tracking-tight">
          {description}
        </p>
      </div>
    </div>
  );
}

export function GlobalExpertiseSection() {
  const companies = [
    {
      company: "Microsoft",
      description: "Experts in cloud solutions and cybersecurity.",
      logo: imgImage47,
    },
    {
      company: (
        <>
          GE (General <br />
          Electric)
        </>
      ),
      description: "Specialists in infrastructure and risk management.",
      logo: imgImage48,
    },
    {
      company: "Blazarex",
      description: "Leading architects of tokenization systems.",
      logo: imgImage49,
    },
    {
      company: "RWE",
      description: "Experts in sustainable energy and financial models.",
      logo: imgImage50,
    },
    {
      company: (
        <>
          INSEAD <br />
          Executive <br />
          MBA Alumn
        </>
      ),
      description: "International strategic management and finance.",
      logo: imgImage51,
    },
  ];

  return (
    <section className="relative bg-[rgba(20,20,20,0.2)] py-16 xs:py-20 sm:py-24 px-3 xs:px-4 sm:px-8 lg:px-[160px] overflow-hidden">
      {/* Gradient Blob */}
      <div className="absolute -left-48 top-64 w-[920px] h-[920px] opacity-6">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1620 1620">
          <g filter="url(#filter0_f_expertise)" opacity="0.06">
            <circle cx="810" cy="810" fill="url(#paint0_linear_expertise)" r="460" />
          </g>
          <defs>
            <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="1620" id="filter0_f_expertise" width="1620" x="0" y="0">
              <feFlood floodOpacity="0" result="BackgroundImageFix" />
              <feBlend in="SourceGraphic" in2="BackgroundImageFix" mode="normal" result="shape" />
              <feGaussianBlur result="effect1_foregroundBlur_expertise" stdDeviation="175" />
            </filter>
            <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_expertise" x1="350" x2="1270" y1="350" y2="1270">
              <stop stopColor="#E2B9EB" />
              <stop offset="0.5" stopColor="#ECECF8" />
              <stop offset="1" stopColor="#B3E1EE" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      <div className="relative z-10 max-w-[1600px] mx-auto">
        <div className="grid grid-cols-1 tablet:grid-cols-2 gap-8 sm:gap-12">
          {/* Left Column */}
          <div>
            <h2 className="font-['Inter_Tight'] font-bold bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent mb-5 xs:mb-6 sm:mb-8 text-[40px] xs:text-[52px] sm:text-[72px] lg:text-[105px] leading-[1.12] sm:leading-[1.2]">
              Global expertise, <br />
              <span className="bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
                united by innovation.
              </span>
            </h2>

            <div className="font-['Inter_Tight'] font-medium text-white text-sm xs:text-base sm:text-xl tracking-tight mb-8 xs:mb-10 sm:mb-12 max-w-[505px]">
              <p className="font-['Inter_Tight'] font-bold mb-4">
                Our team is formed by specialists behind some of the world's largest financial and technological projects:
              </p>
              <p>
                The Life AED team combines the experience of corporate giants and fast-growing startups to build a new digital currency ecosystem.
              </p>
            </div>

            <button className="inline-flex w-full sm:w-auto items-center justify-center gap-2.5 px-8 xs:px-10 sm:px-16 py-4 xs:py-5 sm:py-8 rounded-full bg-gradient-to-r from-[#A40808] via-[#E32829] to-[#FB5D5F] border border-white/10 backdrop-blur-xl hover:opacity-90 transition-all">
              <span className="font-['Inter_Tight'] font-bold text-white text-lg sm:text-xl tracking-tight">Start Now</span>
              <span className="font-['Inter_Tight'] font-bold text-white tracking-tight">→</span>
            </button>
          </div>

          {/* Right Column - Companies */}
          <div className="space-y-3 xs:space-y-4 max-xs:-mx-1">
            {companies.map((item, index) => (
              <ExpertiseCard key={index} company={item.company} description={item.description} logo={item.logo} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
