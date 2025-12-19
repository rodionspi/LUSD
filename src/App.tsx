import { ReactNode, useLayoutEffect, useRef } from "react";

import { HeroSection } from "./components/HeroSection";
import { TokenSupplySection } from "./components/TokenSupplySection";
import { CoreBenefitsSection } from "./components/CoreBenefitsSection";
import { SecureTransferSection } from "./components/SecureTransferSection";
import { HowToBuySection } from "./components/HowToBuySection";
import { GlobalExpertiseSection } from "./components/GlobalExpertiseSection";
import { ForWhomSection } from "./components/ForWhomSection";
import { EcosystemPartnersSection } from "./components/EcosystemPartnersSection";
import { LegalAuditSection } from "./components/LegalAuditSection";
import { NewsSection } from "./components/NewsSection";
import { FAQSection } from "./components/FAQSection";
import { WhitepaperVisionSection } from "./components/WhitepaperVisionSection";
import { MediaMotionSection } from "./components/MediaMotionSection";
import { JoinLivingEconomySection } from "./components/JoinLivingEconomySection";

export default function App() {
  const sections = [
    { key: "hero", element: <HeroSection /> },
    { key: "token", element: <TokenSupplySection /> },
    { key: "benefits", element: <CoreBenefitsSection /> },
    { key: "secure", element: <SecureTransferSection /> },
    { key: "buy", element: <HowToBuySection /> },
    { key: "for-whom", element: <ForWhomSection /> },
    { key: "partners", element: <EcosystemPartnersSection /> },
    { key: "expertise", element: <GlobalExpertiseSection /> },
    { key: "legal", element: <LegalAuditSection /> },
    { key: "whitepaper", element: <WhitepaperVisionSection /> },
    { key: "media", element: <MediaMotionSection /> },
    { key: "news", element: <NewsSection /> },
    { key: "faq", element: <FAQSection /> },
    { key: "join", element: <JoinLivingEconomySection /> },
  ];

  return (
    <div className="w-full">
      {sections.map((section, index) => (
        <SectionOverlap
          key={section.key}
          sectionKey={section.key}
          index={index}
          total={sections.length}
        >
          {section.element}
        </SectionOverlap>
      ))}
    </div>
  );
}

type SectionOverlapProps = {
  children: ReactNode;
  index: number;
  total: number;
  sectionKey: string;
};

function SectionOverlap({ children, index, total, sectionKey }: SectionOverlapProps) {
  const isFirst = index === 0;
  const isLast = index === total - 1;
  const wrapperRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (typeof window === "undefined") return;
      const wrapper = wrapperRef.current;
    if (!wrapper) return;
      const firstSection = wrapper.querySelector("section");
    if (!firstSection) return;
      const computed = window.getComputedStyle(firstSection);
      const backgroundColor = computed.backgroundColor;

    if (backgroundColor) {
      wrapper.style.backgroundColor = backgroundColor;
    }
    
    wrapper.style.removeProperty("background-image");
  }, [sectionKey]);

  return (
    <div
      ref={wrapperRef}
      className={`relative overflow-hidden rounded-t-4xl ${isFirst ? "" : "-mt-10"} ${isLast ? "" : "pb-10"}`}
      style={{ zIndex: index + 1 }}
    >
      {children}
    </div>
  );
}
