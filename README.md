<div align="center">

<img src="docs/assets/coin.webp" alt="LUSD coin" width="180" />

# 🪙 LUSD — Life USD

### 💎 Smart Money for the Digital Economy

**A single-page marketing site for LUSD — the "Living Dirham" — bringing currency to life by making the dirham digital, stable and accessible worldwide.**

[![React](https://img.shields.io/badge/React-18.3-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-6.3-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.1-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com)

[![Radix UI](https://img.shields.io/badge/Radix_UI-primitives-161618?style=flat-square&logo=radixui&logoColor=white)](https://www.radix-ui.com/)
[![SWC](https://img.shields.io/badge/SWC-fast_refresh-F8C457?style=flat-square)](https://swc.rs/)
![Sections](https://img.shields.io/badge/sections-14-A40808?style=flat-square)
![Responsive](https://img.shields.io/badge/responsive-📱_💻_🖥️-E32829?style=flat-square)

🌍 **English** · [🇩🇪 Deutsch](README.de.md)

</div>

---

<div align="center">
  <img src="docs/screenshots/hero.webp" alt="LUSD hero section" width="100%" />
</div>

---

## 📑 Table of Contents

| | |
|---|---|
| [✨ About the Project](#-about-the-project) | [🧩 Page Sections](#-page-sections) |
| [📸 Gallery](#-gallery) | [📱 Responsive Design](#-responsive-design) |
| [🚀 Quick Start](#-quick-start) | [🧰 Tech Stack](#-tech-stack) |
| [📂 Project Structure](#-project-structure) | [🎨 Design System](#-design-system) |
| [🔧 Configuration](#-configuration) | [📄 License & Credits](#-license--credits) |

---

## ✨ About the Project

**LUSD (Life USD)** is a stablecoin project pegged to the dirham. This repository holds its **public-facing landing page** — a single, continuously scrolling React application that walks a visitor from the first headline all the way to the call to action.

The page is built as **14 independent section components** stacked by a small orchestrator in [`App.tsx`](src/App.tsx). Each section is wrapped in a `SectionOverlap` container that gives the page its signature look: sections slide slightly **over** each other with rounded top corners and an ascending `z-index`, so the whole site reads like a deck of cards being dealt.

### 🎯 Highlights

| | Feature | Description |
|:-:|---|---|
| 🎬 | **Motion-first hero** | A transparent, looping WebM of the 3D LUSD coin plays behind the headline — with an autoplay retry loop for restrictive browsers. |
| 🃏 | **Overlapping sections** | Each block overlaps the previous one (`-mt-10` + `rounded-t-4xl` + stacked `z-index`) for a layered, tactile scroll. |
| 🌗 | **Alternating light & dark** | Dark blocks (`#050505`) trade off with white blocks to keep the long page rhythmic and readable. |
| 📱 | **Fully responsive** | A custom `xs` breakpoint plus a shared `LayoutContainer` scale padding from 16 px on phones to 160 px on ultrawide displays. |
| ♾️ | **CSS marquee** | The partner logo strip loops endlessly on pure CSS keyframes — zero JavaScript, zero jank. |
| 📐 | **Height-aware hero** | Media queries adapt the hero CTA spacing to the viewport **height** too, so short landscape phones stay usable. |
| 🧭 | **Anchor navigation** | The sticky header links straight to each section id with `scroll-mt-28` offsets so nothing hides behind the bar. |
| ⚡ | **Instant dev loop** | Vite 6 + SWC give near-instant cold starts and hot module replacement. |

---

## 🧩 Page Sections

The 14 blocks below are rendered in this exact order by [`App.tsx`](src/App.tsx). The `id` column is the anchor the sticky header scrolls to.

| # | Section | `id` | Component | Theme | Purpose |
|:-:|---|---|---|:-:|---|
| 1 | 🎬 Hero | `hero` | [`HeroSection`](src/components/HeroSection.tsx) | 🌑 | Headline, coin video, primary CTA |
| 2 | 🪙 Token Supply | `token` | [`TokenSupplySection`](src/components/TokenSupplySection.tsx) | 🌑 | Peg, supply metrics, explorer link |
| 3 | 💎 Core Benefits | `benefits` | [`CoreBenefitsSection`](src/components/CoreBenefitsSection.tsx) | ☀️ | Four reasons LUSD exists |
| 4 | 🔐 Secure Transfer | `secure` | [`SecureTransferSection`](src/components/SecureTransferSection.tsx) | 🌑 | The STS zero-risk transfer model |
| 5 | 🛒 How to Buy | `buy` | [`HowToBuySection`](src/components/HowToBuySection.tsx) | 🌑 | Crypto and fiat purchase paths |
| 6 | 👥 For Whom | `for-whom` | [`ForWhomSection`](src/components/ForWhomSection.tsx) | ☀️ | Individuals, businesses, exchanges |
| 7 | 🤝 Ecosystem & Partners | `partners` | [`EcosystemPartnersSection`](src/components/EcosystemPartnersSection.tsx) | ☀️ | Infinite partner logo marquee |
| 8 | 🌐 Global Expertise | `expertise` | [`GlobalExpertiseSection`](src/components/GlobalExpertiseSection.tsx) | 🌑 | Team credentials and background |
| 9 | ⚖️ Legal & Audit | `legal` | [`LegalAuditSection`](src/components/LegalAuditSection.tsx) | 🌑 | Audit, legal opinion, registration |
| 10 | 📄 Whitepaper & Vision | `whitepaper` | [`WhitepaperVisionSection`](src/components/WhitepaperVisionSection.tsx) | ☀️ | Document download cards |
| 11 | 🎥 Media & Motion | `media` | [`MediaMotionSection`](src/components/MediaMotionSection.tsx) | ☀️ | Explainer video block |
| 12 | 📰 News & Transparency | `news` | [`NewsSection`](src/components/NewsSection.tsx) | 🌑 | Updates and market activity |
| 13 | ❓ FAQ | `faq` | [`FAQSection`](src/components/FAQSection.tsx) | 🌑 | Accordion of common questions |
| 14 | 🚀 Join the Living Economy | `join` | [`JoinLivingEconomySection`](src/components/JoinLivingEconomySection.tsx) | 🌑 | Closing call to action |

> 🧭 The sticky [`Header`](src/components/Header.tsx) appears from **1310 px** upward and links to `token`, `benefits`, `secure`, `buy`, `expertise`, `whitepaper` and `faq`.

---

## 📸 Gallery

### 🪙 Token Supply — live peg, on-chain proof

<img src="docs/screenshots/token.webp" alt="Token Supply Overview section" width="100%" />

> Headline metrics, the current `Life USD = $1.001` peg, and a direct link into the blockchain explorer.

<br />

### 💎 Core Benefits — why LUSD exists

<img src="docs/screenshots/benefits.webp" alt="Core Benefits section" width="100%" />

> Four benefit cards on a bright panel: full backing, fast incident support, neutral jurisdiction and legal international settlements.

<br />

### 🔐 Secure Transfer System (STS)

<img src="docs/screenshots/secure.webp" alt="Secure Transfer System section" width="100%" />

> Three transfer methods presented as dark glass cards — the project's zero-risk transfer promise.

<br />

### 🛒 How to Buy — crypto or fiat

<img src="docs/screenshots/buy.webp" alt="How to Buy section" width="100%" />

> Two side-by-side paths, each a vertical step list with dot markers and a connector line: swap USDT/USDC on a partner DEX, or wire fiat and receive tokens in your wallet.

<br />

### 👥 For Whom — three audiences

<img src="docs/screenshots/for-whom.webp" alt="For Whom section" width="100%" />

> Individuals, businesses and exchanges, each with its own entry point into the ecosystem.

<br />

### 🌐 Global Expertise — the team behind it

<img src="docs/screenshots/expertise.webp" alt="Global Expertise section" width="100%" />

> A credentials list rendered as logo rows — Microsoft, GE, Blazarex, RWE, INSEAD.

<br />

### 🤝 Ecosystem & Partners

<img src="docs/screenshots/partners.webp" alt="Ecosystem and Partners section" width="100%" />

> An infinite CSS marquee of partner logos, running edge to edge.

<br />

### ⚖️ Legal & Audit

<img src="docs/screenshots/legal.webp" alt="Legal and Audit section" width="100%" />

> Smart contract audit report, UAE legal opinion and issuer registration — published openly.

<br />

### 📄 Whitepaper & Vision

<img src="docs/screenshots/whitepaper.webp" alt="Whitepaper and Vision section" width="100%" />

> Download cards for the whitepaper and the detailed presentation.

<br />

### ❓ FAQ

<img src="docs/screenshots/faq.webp" alt="FAQ section" width="100%" />

> A minimal accordion answering the three questions every visitor asks first.

<br />

### 🚀 Join the Living Economy

<img src="docs/screenshots/join.webp" alt="Join the Living Economy closing section" width="100%" />

> The closing call to action, with both the purchase and the contact path.

---

## 📱 Responsive Design

The layout is built mobile-first and verified from **375 px phones** all the way up to **1920 px+ desktops**.

<div align="center">
  <img src="docs/screenshots/m-hero.webp" alt="Mobile hero" width="30%" />
  <img src="docs/screenshots/m-benefits.webp" alt="Mobile core benefits" width="30%" />
  <img src="docs/screenshots/m-buy.webp" alt="Mobile how to buy" width="30%" />
</div>

<div align="center"><sub>📱 iPhone-class viewport (390 × 844) — hero, benefits and purchase flow</sub></div>

<br />

**Breakpoints** — a custom `xs` step is added on top of the Tailwind defaults:

| Token | Width | Target |
|---|---|---|
| `xs` | `480px` | 📱 Phones in landscape / small devices |
| `sm` | `640px` | 📱 Small tablets |
| `md` | `768px` | 📔 Tablets |
| `lg` | `1024px` | 💻 Laptops |
| `xl` | `1280px` | 🖥️ Desktops |
| `2xl` | `1536px` | 🖥️ Large desktops |

**Horizontal rhythm** — every section shares one [`LayoutContainer`](src/components/LayoutContainer.tsx), so page padding scales in a single place:

```
 16px  →   60px   →   80px   →  160px
< 640   ≥ 640     ≥ 1440     ≥ 1920
```

---

## 🚀 Quick Start

### 📋 Prerequisites

- 🟢 **Node.js 18+** (Vite 6 requirement)
- 📦 **npm** (a `package-lock.json` is committed)

### ⚡ Installation

```bash
git clone https://github.com/rodionspi/LUSD.git
```

```bash
cd LUSD && npm install
```

### 🔥 Development

```bash
npm run dev
```

> 🌐 The dev server starts on **http://localhost:3000** and opens your browser automatically.

### 📦 Production build

```bash
npm run build
```

> 🎁 The optimized bundle lands in **`build/`** (target: `esnext`).

### 👀 Preview the build locally

```bash
npx vite preview --outDir build
```

### 📜 Available scripts

| Script | Command | What it does |
|---|---|---|
| 🔥 Dev | `npm run dev` | Vite dev server on port 3000 with HMR |
| 📦 Build | `npm run build` | Production bundle into `build/` |

---

## 🧰 Tech Stack

### 🏗️ Core stack — what the page actually runs on

<div align="center">

| Layer | Technology | Version | Why |
|---|---|---|---|
| ⚛️ **UI** | [React](https://react.dev) | `18.3` | Component model for the 14 page sections |
| 🔷 **Language** | [TypeScript](https://www.typescriptlang.org/) | `5.x` | `strict` mode, `@/*` path alias |
| ⚡ **Bundler** | [Vite](https://vitejs.dev) | `6.3.5` | Instant dev server, `esnext` output |
| 🦀 **Compiler** | [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react-swc) | `3.10` | SWC-powered fast refresh |
| 🎨 **Styling** | [Tailwind CSS](https://tailwindcss.com) | `4.1` | Utility-first, wired in via `@tailwindcss/vite` |
| 🎯 **Icons** | [lucide-react](https://lucide.dev) | `0.487` | Arrow icons in the FAQ accordion |

</div>

**Typography** — [Inter Tight](https://fonts.google.com/specimen/Inter+Tight) and [Roboto](https://fonts.google.com/specimen/Roboto), loaded from Google Fonts with `preconnect` hints in [`index.html`](index.html).

### 📦 Installed and ready — not yet wired up

`package.json` also ships the full **shadcn/ui** dependency set. Nothing under `src/` imports these yet, so they add no weight to the bundle — they are there so UI work can start without another install round:

<div align="center">

| Package | For |
|---|---|
| 🧱 [Radix UI](https://www.radix-ui.com/) *(28 primitives)* | Accessible dialog, accordion, tabs, tooltip, select… |
| 📊 [Recharts](https://recharts.org) | Charts and data visualisation |
| 🎠 [Embla Carousel](https://www.embla-carousel.com/) | Touch-friendly sliders |
| 📝 [react-hook-form](https://react-hook-form.com) · [input-otp](https://input-otp.rodz.dev/) | Forms and OTP inputs |
| 🔔 [Sonner](https://sonner.emilkowal.ski/) · [vaul](https://vaul.emilkowal.ski/) | Toasts and drawers |
| 🌗 [next-themes](https://github.com/pacocoursey/next-themes) | Colour-scheme switching |
| 🧰 [clsx](https://github.com/lukeed/clsx) · [tailwind-merge](https://github.com/dcastil/tailwind-merge) · [cva](https://cva.style/) | Class-name composition |
| 📅 [react-day-picker](https://daypicker.dev/) · [cmdk](https://cmdk.paco.me/) | Date picker and command palette |

</div>

> 💡 Running `npm prune` will **not** drop these — remove them from `package.json` first if you want a leaner install.

---

## 📂 Project Structure

```
LUSD/
├── 📄 index.html                  # Entry HTML · fonts · #root
├── ⚙️  vite.config.ts              # Plugins · aliases · port 3000 · outDir build/
├── 🎨 tailwind.config.ts          # Custom xs breakpoint + Tailwind defaults
├── 🔷 tsconfig.json               # strict TS · "@/*" → "./src/*"
│
├── 📁 public/
│   └── 🎬 media/coin.webm         # Transparent 3D coin loop (hero + header)
│
└── 📁 src/
    ├── 🚀 main.tsx                # createRoot → <App />
    ├── 🧩 App.tsx                 # Section registry + SectionOverlap wrapper
    │
    ├── 📁 components/             # One file per page section
    │   ├── 🧭 Header.tsx                    # Sticky nav (≥ 1310px)
    │   ├── 🎬 HeroSection.tsx               # Headline + coin video + CTA
    │   ├── 🪙 TokenSupplySection.tsx        # Peg, supply metrics, explorer link
    │   ├── 💎 CoreBenefitsSection.tsx       # 4 benefit cards
    │   ├── 🔐 SecureTransferSection.tsx     # STS — 3 transfer methods
    │   ├── 🛒 HowToBuySection.tsx           # Crypto & fiat purchase paths
    │   ├── 👥 ForWhomSection.tsx            # Individuals · Businesses · Exchanges
    │   ├── 🤝 EcosystemPartnersSection.tsx  # Infinite partner marquee
    │   ├── 🌐 GlobalExpertiseSection.tsx    # Team credentials
    │   ├── ⚖️  LegalAuditSection.tsx         # Audit · legal opinion · registration
    │   ├── 📄 WhitepaperVisionSection.tsx   # Document download cards
    │   ├── 🎥 MediaMotionSection.tsx        # Explainer video block
    │   ├── 📰 NewsSection.tsx               # News & transparency cards
    │   ├── ❓ FAQSection.tsx                # Accordion
    │   ├── 🚀 JoinLivingEconomySection.tsx  # Closing CTA
    │   └── 📐 LayoutContainer.tsx           # Shared responsive padding
    │
    ├── 📁 assets/                 # Section imagery & 3D renders (PNG)
    ├── 📁 imports/                # Exported Figma SVG path data
    └── 📁 styles/style.css        # Tailwind entry + keyframes + base font
```

---

## 🎨 Design System

### 🌈 Colour palette

| Swatch | Hex | Role |
|:-:|---|---|
| 🔴 | `#A40808` | Primary brand red — gradient start, accents |
| 🔥 | `#E32829` | Signal red — arrows, hover, highlights |
| 🌸 | `#FB5D5F` | Light red — CTA gradient end |
| ⚫ | `#050505` | Section background (dark blocks) |
| ⬛ | `#000000` | Page background |
| ⬜ | `#FFFFFF` | Light blocks, primary text on dark |
| 🩶 | `#E3E0D8` → `#273441` | Hero ambient gradient (100 px Gaussian blur) |

### ✍️ Typography

- **Display & body** — `Inter Tight`, weight `700` as the global default
- **Secondary** — `Roboto`
- **Hero scale** — `36px` → `62px` → `64px` → `82px` across breakpoints
- Headlines use `bg-clip-text` gradients from white to grey for a metallic finish

### 🎞️ Animation & layout helpers

Everything lives as plain CSS in [`style.css`](src/styles/style.css) — no animation library, no scroll listeners.

| Class | Behaviour | Status |
|---|---|:-:|
| `.partners-carousel` | `20s` linear ∞ marquee, `width: max-content` | ✅ in use |
| `.buy-connector-line` | Positions the vertical step connector in *How to Buy* | ✅ in use |
| `.hero-cta-spacing` | Five `max-height` queries (830 → 520 px) that tighten hero CTA spacing on short screens | ✅ in use |
| `.forwhom-marquee` | `24s` linear ∞ marquee | 💤 defined, unused |
| `.animate-slide-left` | `8s` linear ∞ ticker | 💤 defined, unused |

### 🧱 The overlap effect

```tsx
// App.tsx — every section but the first pulls up and stacks over its predecessor.
// hero, partners and media opt out of the rounded top edge.
const rounded = ["media", "partners", "hero"].includes(sectionKey) ? "" : "rounded-t-4xl";

className={`relative overflow-hidden ${rounded} scroll-mt-28
            ${isFirst ? "" : "-mt-10"} ${isLast ? "" : "pb-10"}`}
style={{ zIndex: index + 1 }}
```

---

## 🔧 Configuration

### 🛣️ Path alias

Import anything under `src/` with the `@` prefix — configured in both [`vite.config.ts`](vite.config.ts) and [`tsconfig.json`](tsconfig.json):

```tsx
import logo from "@/assets/b6505861110d2a35b2b764cc806ab94081a10611.png";
```

### 🖥️ Dev server

```ts
server: { port: 3000, open: true }
```

### 📦 Build output

```ts
build: { target: "esnext", outDir: "build" }
```

### 📌 Versioned import aliases

`vite.config.ts` also maps versioned specifiers (e.g. `sonner@2.0.3` → `sonner`) so that design-tool exports resolve against the installed packages without hand-editing every import.

---

## 📄 License & Credits

This repository does not currently ship a license file, so **all rights are reserved** by default. Add a `LICENSE` if you intend to open it up.

Third-party material, as recorded in [`src/Attributions.md`](src/Attributions.md):

- 🧱 Components from [**shadcn/ui**](https://ui.shadcn.com/) — [MIT](https://github.com/shadcn-ui/ui/blob/main/LICENSE.md)
- 📷 Photography from [**Unsplash**](https://unsplash.com) — [Unsplash License](https://unsplash.com/license)
- 🔤 Fonts from [**Google Fonts**](https://fonts.google.com) — Inter Tight & Roboto ([OFL](https://openfontlicense.org/))

---

<div align="center">

<img src="docs/assets/coin-static.png" alt="LUSD coin" width="90" />

### 💫 Join the Living Economy

**Connect to a new payment infrastructure where money lives on the blockchain.**

Built with ❤️ and ⚛️ React · [🇩🇪 Deutsche Version](README.de.md)

</div>
