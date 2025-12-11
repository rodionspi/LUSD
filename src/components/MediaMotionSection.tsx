import imgMediaPoster from "@/assets/94270b917d16bca07241bdf77d6bacc386d766b3.png";

export function MediaMotionSection() {
  return (
    <section className="relative bg-[#f7f6fb] py-24 px-4 lg:px-[160px]">
      <div className="max-w-[1200px] mx-auto text-center">
        <h2 className="font-['Inter_Tight'] font-bold text-[105px] leading-[1.2] text-[#141214] mb-4">
          Media & Motion
        </h2>
        <p className="font-['Inter_Tight'] font-normal text-[#403A42] text-xl tracking-tight mb-16 max-w-[640px] mx-auto">
          See how it works, a short video showing how the “living dirham” connects fiat and cryptocurrency.
        </p>

        <div className="relative rounded-[36px] overflow-hidden shadow-[0_40px_80px_rgba(5,5,5,0.35)]">
          <img alt="" className="w-full h-[480px] object-cover" src={imgMediaPoster} />
          <div className="absolute inset-0 bg-black/55" />
          <button className="absolute inset-0 flex items-center justify-center" aria-label="Play video">
            <span className="flex items-center justify-center w-20 h-20 rounded-full bg-[#A40808] text-white text-3xl font-bold">
              ▶
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}
