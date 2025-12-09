import imgTelegramCloudDocument458795037694225358731 from "figma:asset/d7341e3aac2f55f19103ed4c5b1e3722d56b8cdf.png";
import imgNoise from "figma:asset/94270b917d16bca07241bdf77d6bacc386d766b3.png";
import svgPaths from "../imports/svg-grkv14oa4q";

export function HeroSection() {
  return (
    <section className="relative min-h-screen w-full overflow-hidden">
      {/* Gradient Background */}
      <div className="absolute inset-0 bg-black opacity-20">
        <div className="absolute inset-0">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1605 1390">
            <g filter="url(#filter0_f_hero)" id="Vector 05">
              <path clipRule="evenodd" d={svgPaths.p3517ee40} fill="url(#paint0_linear_hero)" fillRule="evenodd" />
            </g>
            <defs>
              <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="1389.55" id="filter0_f_hero" width="1605" x="0" y="0">
                <feFlood floodOpacity="0" result="BackgroundImageFix" />
                <feBlend in="SourceGraphic" in2="BackgroundImageFix" mode="normal" result="shape" />
                <feGaussianBlur result="effect1_foregroundBlur_hero" stdDeviation="100" />
              </filter>
              <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_hero" x1="802.5" x2="802.5" y1="200" y2="1189.55">
                <stop stopColor="#E3E0D8" />
                <stop offset="1" stopColor="#273441" />
              </linearGradient>
            </defs>
          </svg>
        </div>
        <div className="absolute inset-0 mix-blend-screen opacity-30">
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgNoise} />
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 lg:px-[160px] pt-[160px] pb-32">
        <div className="flex flex-col lg:flex-row items-start justify-between gap-12">
          {/* Left Column - Text Content */}
          <div className="flex-1 max-w-2xl">
            {/* Badge */}
            <div className="inline-flex items-center justify-center px-5 py-2.5 rounded-md border border-[rgba(255,255,255,0.02)] mb-12">
              <p className="bg-gradient-to-r from-purple-200 via-blue-200 to-cyan-200 bg-clip-text font-['Inter_Tight'] font-bold text-transparent tracking-tight">
                Life USD — The Living Dirham
              </p>
            </div>

            {/* Main Headline */}
            <h1 className="font-['Inter_Tight'] font-bold text-white mb-8">
              <span className="block bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">LUSD —</span>
              <span className="block bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">Smart Money</span>
              <span className="block bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">for the Digital</span>
              <span className="block bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">Economy</span>
            </h1>

            {/* Description */}
            <p className="font-['Inter_Tight'] font-bold opacity-80 text-white text-xl tracking-tight mb-12 max-w-[469px]">
              We are bringing currency to life by making <br />
              the dirham digital<span className="font-['Inter_Tight'] font-normal">, stable, and accessible worldwide.</span>
            </p>

            {/* CTA Button */}
            <button className="inline-flex items-center gap-2.5 px-16 py-8 rounded-full bg-gradient-to-r from-purple-600/20 to-blue-600/20 border border-white/10 backdrop-blur-xl hover:from-purple-600/30 hover:to-blue-600/30 transition-all">
              <span className="font-['Inter_Tight'] font-bold text-white text-xl tracking-tight">Get LUSD</span>
              <span className="font-['Inter_Tight'] font-bold text-white tracking-tight">→</span>
            </button>
          </div>

          {/* Right Column - Hero Image */}
          <div className="flex-1 flex items-center justify-center lg:justify-end">
            <div className="w-full max-w-[697px] h-[721px] relative">
              <img 
                alt="Life USD Visualization" 
                className="w-full h-full object-contain" 
                src={imgTelegramCloudDocument458795037694225358731} 
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
