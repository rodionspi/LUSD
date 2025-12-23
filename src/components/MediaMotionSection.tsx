import imgMediaPoster from "@/assets/94270b917d16bca07241bdf77d6bacc386d766b3.png";

export function MediaMotionSection() {
  return (
    <section className="relative bg-[#f7f6fb] py-16 xs:py-20 sm:py-24 px-3 xs:px-4 sm:px-8 lg:px-[160px]">
      <div className="max-w-[1200px] mx-auto text-center">
        <h2 className="font-['Inter_Tight'] font-bold text-[#141214] mb-4 text-[36px] sm:text-[62px] md:text-[64px] xl:text-[82px] leading-[1.12] sm:leading-[1.2]">
          Media & Motion
        </h2>
        <p className="font-['Inter_Tight'] font-normal text-[#403A42] text-[14px] sm:text-[16px] 2xl:text-[20px] tracking-tight mb-8 xs:mb-12 sm:mb-16 max-w-[640px] mx-auto px-2">
          See how it works, a short video showing how the “living dirham” connects fiat and cryptocurrency.
        </p>

        <div className="relative rounded-[30px] xs:rounded-[36px] overflow-hidden shadow-[0_40px_80px_rgba(5,5,5,0.35)]">
          <img alt="" className="w-full h-[220px] xs:h-[260px] sm:h-[360px] md:h-[420px] lg:h-[480px] object-cover" src={imgMediaPoster} />
          <div className="absolute inset-0 bg-black/55" />
          <button className="absolute inset-0 flex items-center justify-center" aria-label="Play video">
            <span className="flex items-center justify-center w-14 h-14 sm:w-20 sm:h-20 rounded-full bg-[#A40808] text-white text-2xl sm:text-3xl font-bold">
              ▶
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}
