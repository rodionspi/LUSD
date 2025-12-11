import imgTelegramCloudDocument458795037694225358731 from "@/assets/d7341e3aac2f55f19103ed4c5b1e3722d56b8cdf.png";
import heroVideo from "@/assets/coin.webm";
import svgPaths from "../imports/svg-grkv14oa4q";

export function HeroSection() {
  return (
    <section className="relative w-full overflow-hidden bg-black">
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
      </div>

      {/* Mobile Background Video */}
      <div className="absolute inset-0 sm:hidden pointer-events-none">
        <video
          className="absolute inset-0 w-full h-full object-cover opacity-70"
          src={heroVideo}
          autoPlay
          loop
          muted
          playsInline
          disablePictureInPicture
          controlsList="nodownload noremoteplayback"
          poster={imgTelegramCloudDocument458795037694225358731}
        />
        <div className="absolute inset-0 bg-black/35" />
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto w-full px-4 pt-24 pb-16">
        <div className="flex flex-col sm:flex-row items-center lg:items-start justify-center gap-10 sm:gap-12">
          {/* Left Column - Text Content */}
          <div className="flex-1 order-2 sm:order-1 w-full max-w-2xl text-left relative mx-auto px-6 py-8 rounded-[32px] border border-white/10 bg-black/55 backdrop-blur-sm sm:mx-0 sm:max-w-none sm:px-0 sm:py-0 sm:border-0 sm:bg-transparent sm:backdrop-blur-0 sm:rounded-none sm:ml-20 lg:ml-10 2xl:ml-30 3xl:ml-80">
            {/* Badge */}
            <div className="inline-flex items-center justify-center px-5 py-2.5 rounded-md border border-[rgba(255,255,255,0.08)] mb-8 sm:mb-12 bg-[#A40808]/30">
              <p className="bg-gradient-to-r from-[#A40808] via-[#E32829] to-[#E32829] bg-clip-text font-['Inter_Tight'] font-bold text-transparent tracking-tight">
                Life USD — The Living Dirham
              </p>
            </div>

            {/* Main Headline */}
            <h1 className="font-['Inter_Tight'] font-bold text-white text-[52px] sm:text-[72px] xl:text-[105px] leading-[1.15] sm:leading-[1.12] lg:leading-[1.2] mb-6 sm:mb-8">
              <span className="block bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">LUSD —</span>
              <span className="block bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">Smart Money</span>
              <span className="block bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">for the Digital</span>
              <span className="block bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">Economy</span>
            </h1>

            {/* Description */}
            <p className="font-['Inter_Tight'] font-bold opacity-80 text-white text-base sm:text-lg tracking-tight mb-8 sm:mb-12 max-w-[520px] mx-auto lg:mx-0">
              We are bringing currency to life by making <br />
              the dirham digital<span className="font-['Inter_Tight'] font-normal">, stable, and accessible worldwide.</span>
            </p>

            {/* CTA Button */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <button className="inline-flex w-full sm:w-auto items-center justify-center gap-2.5 px-10 py-5 rounded-full bg-gradient-to-r from-[#A40808] to-[#FB5D5F] border border-white/10 backdrop-blur-xl hover:opacity-90 transition-all">
                <span className="font-['Inter_Tight'] font-bold text-white text-lg sm:text-xl tracking-tight">Get LUSD</span>
                <span className="font-['Inter_Tight'] font-bold text-white tracking-tight">→</span>
              </button>
              <button className="inline-flex w-full sm:w-auto items-center justify-center gap-2.5 px-10 py-5 rounded-full border border-white/20 bg-white/5 hover:bg-white/10 transition-all">
                <span className="font-['Inter_Tight'] font-bold text-white text-lg sm:text-xl tracking-tight">Contact Team</span>
                <span className="font-['Inter_Tight'] font-bold text-white tracking-tight">→</span>
              </button>
            </div>
          </div>

          {/* Right Column - Hero Image */}
          <div className="hidden md:flex flex-1 order-1 md:order-2 w-full items-center justify-center">
            <div className="w-full h-[320px] sm:h-[420px] md:h-[520px] lg:h-[640px] xl:h-[720px] relative rounded-[36px]">
              <video
                className="w-full h-full object-contain"
                src={heroVideo}
                autoPlay
                loop
                muted
                playsInline
                disablePictureInPicture
                controlsList="nodownload noremoteplayback"
                poster={imgTelegramCloudDocument458795037694225358731} // optional fallback frame
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
