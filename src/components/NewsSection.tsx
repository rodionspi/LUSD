import { useCallback, useEffect, useRef, useState } from "react";

import imgImage44 from "@/assets/11755838e0c7cde25df33596c535574113991e60.png";

function NewsCard() {
  return (
    <div className="relative backdrop-blur-xl border border-[rgba(255,255,255,0.1)] rounded-[20px] overflow-hidden lg:overflow-visible min-h-[360px] sm:min-h-[520px] lg:min-h-[652px] w-full">
      {/* Gradient Blob */}
      <div className="absolute -top-64 left-32 w-[443px] h-[443px]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1143 1143">
          <g filter="url(#filter0_f_news)" opacity="0.08">
            <circle cx="571.5" cy="571.5" fill="var(--fill-0, white)" r="221.5" />
          </g>
          <defs>
            <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="1143" id="filter0_f_news" width="1143" x="0" y="0">
              <feFlood floodOpacity="0" result="BackgroundImageFix" />
              <feBlend in="SourceGraphic" in2="BackgroundImageFix" mode="normal" result="shape" />
              <feGaussianBlur result="effect1_foregroundBlur_news" stdDeviation="175" />
            </filter>
          </defs>
        </svg>
      </div>

      <div className="relative z-10 p-8 sm:p-10 lg:p-12 flex flex-col h-full w-full">
        {/* Image */}
        <div className="bg-white rounded-[24px] overflow-hidden mb-6 xs:mb-8">
          <img alt="" className="w-full h-[180px] xs:h-[200px] sm:h-[260px] lg:h-[280px] object-cover" src={imgImage44} />
        </div>

        {/* Content */}
        <div className="flex-1 flex flex-col">
          <h3 className="font-['Inter_Tight'] font-bold bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent text-[16px] sm:text-[20px] 2xl:text-[24px] tracking-tight mb-3 xs:mb-4 sm:mb-6">
            Headline
          </h3>

          <p className="font-['Inter_Tight'] font-normal text-white text-[14px] sm:text-[16px] 2xl:text-[20px] tracking-tight mb-5 xs:mb-6 sm:mb-8 flex-1">
            Новости, обновления, движение средств и рыночная активность Life AED в реальном времени.
          </p>

          <button className="font-['Inter_Tight'] font-bold text-white text-[14px] sm:text-[16px] 2xl:text-[20px] underline decoration-solid tracking-tight hover:opacity-80 transition-opacity self-start">
            To explore the document →
          </button>
        </div>
      </div>
    </div>
  );
}

export function NewsSection() {
  const carouselRef = useRef<HTMLDivElement>(null);
  const [canScroll, setCanScroll] = useState({ left: false, right: false });

  const updateScrollState = useCallback(() => {
    const node = carouselRef.current;
    if (!node) return;

    const { scrollLeft, scrollWidth, clientWidth } = node;
    setCanScroll({
      left: scrollLeft > 0,
      right: scrollLeft + clientWidth < scrollWidth - 1,
    });
  }, []);

  useEffect(() => {
    updateScrollState();
    const node = carouselRef.current;
    if (!node) return;

    node.addEventListener("scroll", updateScrollState, { passive: true });
    window.addEventListener("resize", updateScrollState);

    return () => {
      node.removeEventListener("scroll", updateScrollState);
      window.removeEventListener("resize", updateScrollState);
    };
  }, [updateScrollState]);

  const handleScroll = (direction: "left" | "right") => {
    const node = carouselRef.current;
    if (!node) return;

    const gap = parseFloat(getComputedStyle(node).gap || "0");
    const offset = node.clientWidth + gap;
    const delta = direction === "left" ? -offset : offset;

    node.scrollBy({ left: delta, behavior: "smooth" });
  };

  const newsItems = Array.from({ length: 3 });

  return (
    <section className="relative rounded-t-4xl bg-black py-16 xs:py-20 sm:py-24 px-3 xl:px-[100px] m-0">
      <div className="w-[] mx-auto flex flex-col items-center">
        {/* Header */}
        <h2 className="font-['Inter_Tight'] font-bold text-center bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent mb-6 xs:mb-10 sm:mb-16 text-[36px] sm:text-[62px] md:text-[64px] xl:text-[82px] leading-[1.12] sm:leading-[1.2]">
          News & Transparency
        </h2>

        {/* News Grid */}
        <div className="relative flex flex-col w-full items-left lg:items-center">
          <div className="flex flex-row items-center gap-2 mb-6 sm:mb-10">
              <button
                aria-label="Scroll left"
                className=" flex lg:hidden z-20 flex h-12 w-12 items-center justify-center rounded-full border border-[rgba(255,255,255,0.1)] bg-[rgba(255,255,255,0.06)] backdrop-blur-md shadow-lg transition hover:bg-[rgba(255,255,255,0.12)] disabled:opacity-40 disabled:cursor-not-allowed"
                disabled={!canScroll.left}
                onClick={() => handleScroll("left")}
                type="button"
              >
                <span className="text-white text-xl">←</span>
              </button>

              <button
                aria-label="Scroll right"
                className=" flex lg:hidden z-20 flex h-12 w-12 items-center justify-center rounded-full border border-[rgba(255,255,255,0.1)] bg-[rgba(255,255,255,0.06)] backdrop-blur-md shadow-lg transition hover:bg-[rgba(255,255,255,0.12)] disabled:opacity-40 disabled:cursor-not-allowed"
                disabled={!canScroll.right}
                onClick={() => handleScroll("right")}
                type="button"
              >
                <span className="text-white text-xl">→</span>
              </button>
          </div>

          <div
            ref={carouselRef}
            className="flex gap-5 sm:gap-6 justify-left lg:justify-center overflow-hidden w-full sm:overflow-hidden lg:overflow-visible lg:w-[90%] snap-x snap-mandatory"
          >
            {newsItems.map((_, idx) => (
              <div className="snap-start basis-full sm:basis-1/2 lg:basis-1/3 shrink-0" data-news-card key={idx}>
                <NewsCard />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
