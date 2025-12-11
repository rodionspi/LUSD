import imgImage29 from "@/assets/d4a3bb8af7c03fe1f758d179a4288add19bf9857.png";
import imgImage30 from "@/assets/b6505861110d2a35b2b764cc806ab94081a10611.png";
import imgImage32 from "@/assets/a8cf9d6dfddedb7d932033c65926c753e14a7c47.png";
import { useState } from "react";

function FAQItem({
  question,
  answer,
  icon,
}: {
  question: string;
  answer: string;
  icon: string;
}) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-b border-[rgba(255,255,255,0.1)] pb-5 xs:pb-6">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-start gap-4 sm:gap-6 text-left hover:opacity-80 transition-opacity"
      >
        <img alt="" className="w-9 h-9 xs:w-10 xs:h-10 sm:w-[52px] sm:h-[52px] object-cover flex-shrink-0" src={icon} />
        <div className="flex-1">
          <h4 className="font-['Inter_Tight'] font-bold text-white text-base xs:text-lg sm:text-2xl tracking-tight mb-1 sm:mb-2">
            {question}
          </h4>
          {isOpen && (
            <p className="font-['Inter_Tight'] font-normal opacity-80 text-white text-sm xs:text-base sm:text-xl tracking-tight mt-2 xs:mt-3 sm:mt-4">
              {answer}
            </p>
          )}
        </div>
        <span className="font-['Inter_Tight'] font-bold text-white text-lg xs:text-xl sm:text-2xl flex-shrink-0">
          {isOpen ? "−" : "+"}
        </span>
      </button>
    </div>
  );
}

export function FAQSection() {
  const faqs = [
    {
      question: "What is Life USD?",
      answer: "Life USD (LUSD) is a stablecoin pegged to the UAE Dirham, designed to provide a stable and transparent digital currency for global transactions.",
      icon: imgImage29,
    },
    {
      question: "How is LUSD backed?",
      answer: "LUSD maintains a strict 1:1 reserve ratio with all backing funds held in regulated financial institutions in the UAE.",
      icon: imgImage30,
    },
    {
      question: "Where can I buy LUSD?",
      answer: "You can buy LUSD through partner DEX exchanges using cryptocurrency, or through bank transfer using fiat currency.",
      icon: imgImage32,
    },
    {
      question: "Is LUSD safe?",
      answer: "Yes, LUSD is backed by reserves in regulated UAE banks and includes fast incident support to block compromised assets in case of fraud or theft.",
      icon: imgImage29,
    },
    {
      question: "Can businesses use LUSD?",
      answer: "Absolutely. LUSD enables businesses to conduct international crypto payments with full legal protection and transparency.",
      icon: imgImage30,
    },
  ];

  return (
    <section className="relative py-16 xs:py-20 sm:py-24 px-3 xs:px-4 sm:px-8 lg:px-[160px] mb-16 sm:mb-24">
      <div className="max-w-[1000px] mx-auto">
        {/* Header */}
        <h2 className="font-['Inter_Tight'] font-bold text-center bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent mb-6 xs:mb-10 sm:mb-16 text-[40px] xs:text-[52px] sm:text-[72px] lg:text-[105px] leading-[1.12] sm:leading-[1.2]">
          FAQ
        </h2>

        {/* FAQ List */}
        <div className="space-y-6 xs:space-y-8">
          {faqs.map((faq, index) => (
            <FAQItem key={index} question={faq.question} answer={faq.answer} icon={faq.icon} />
          ))}
        </div>

        {/* Footer CTA */}
        <div className="mt-16 text-center">
          <p className="font-['Inter_Tight'] font-normal text-white text-sm xs:text-base sm:text-xl tracking-tight mb-6 xs:mb-8">
            Still have questions?{" "}
            <button className="font-['Inter_Tight'] font-bold underline hover:opacity-80 transition-opacity">
              Contact us
            </button>
          </p>
        </div>
      </div>
    </section>
  );
}
