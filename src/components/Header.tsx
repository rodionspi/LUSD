import logo from "@/assets/b6505861110d2a35b2b764cc806ab94081a10611.png";
import { LayoutContainer } from "./LayoutContainer";

type NavLink = {
  label: string;
  href: string;
};

const navLinks: NavLink[] = [
  { label: "Token Supply", href: "#token" },
  { label: "Core Benefits", href: "#benefits" },
  { label: "STS", href: "#secure" },
  { label: "How to Buy", href: "#buy" },
  { label: "Team", href: "#expertise" },
  { label: "Whitepaper & Vision", href: "#whitepaper" },
  { label: "FAQ", href: "#faq" },
];

export function Header() {
  return (
    <header className="hidden min-[1310px]:block sticky top-0 z-50 bg-[#050505]/95 backdrop-blur-md border-b border-white/5">
      <LayoutContainer>
        <div className="flex flex-wrap items-center justify-between gap-4 py-3 lg:py-4">
          <div className="flex items-center gap-3 min-w-[140px]">
            <img
              src={logo}
              alt="Blazarex logo"
              className="h-9 w-auto md:h-10 brightness-0 invert"
              loading="lazy"
            />
          </div>

          <nav className="flex-1 max-w-[770px]">
            <ul className="flex flex-wrap items-center justify-center gap-5 lg:gap-6 xl:gap-8 text-white/90 text-[14px] font-semibold tracking-tight">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="transition-colors hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-3">
            <a
              href="#join"
              className="inline-flex w-[175px] h-[52px] items-center justify-center gap-2 rounded-full bg-white text-[14px] font-semibold text-[#A40808] shadow-sm transition hover:bg-white/90"
            >
              <span>Contact Team</span>
              <span className="text-[#E32829]">→</span>
            </a>
            <a
              href="#buy"
              className="inline-flex w-[175px] h-[52px] items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#A40808] to-[#FB5D5F] text-[14px] font-semibold text-white shadow-sm transition hover:opacity-90"
            >
              <span>Get Life AED</span>
              <span>→</span>
            </a>
          </div>
        </div>
      </LayoutContainer>
    </header>
  );
}
