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
  return (
    <div className="bg-[#050505] min-h-screen w-full space-y-12 xs:space-y-14 sm:space-y-16">
      <HeroSection />
      <TokenSupplySection />
      <CoreBenefitsSection />
      <SecureTransferSection />
      <HowToBuySection />
      <ForWhomSection />
      <EcosystemPartnersSection />
      <GlobalExpertiseSection />
      <LegalAuditSection />
      <WhitepaperVisionSection />
      <MediaMotionSection />
      <NewsSection />
      <FAQSection />
      <JoinLivingEconomySection />
    </div>
  );
}
