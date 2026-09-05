<div align="center">

<img src="docs/assets/coin.webp" alt="LUSD Münze" width="180" />

# 🪙 LUSD — Life USD

### 💎 Smartes Geld für die digitale Wirtschaft

**Eine Single-Page-Marketingseite für LUSD — den „Living Dirham" — die Währung zum Leben erweckt, indem sie den Dirham digital, stabil und weltweit zugänglich macht.**

[![React](https://img.shields.io/badge/React-18.3-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-6.3-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.1-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com)

[![Radix UI](https://img.shields.io/badge/Radix_UI-Primitives-161618?style=flat-square&logo=radixui&logoColor=white)](https://www.radix-ui.com/)
[![SWC](https://img.shields.io/badge/SWC-Fast_Refresh-F8C457?style=flat-square)](https://swc.rs/)
![Sektionen](https://img.shields.io/badge/Sektionen-14-A40808?style=flat-square)
![Responsiv](https://img.shields.io/badge/responsiv-📱_💻_🖥️-E32829?style=flat-square)

🌍 [🇬🇧 English](README.md) · **Deutsch**

</div>

---

<div align="center">
  <img src="docs/screenshots/hero.webp" alt="LUSD Hero-Bereich" width="100%" />
</div>

---

## 📑 Inhaltsverzeichnis

| | |
|---|---|
| [✨ Über das Projekt](#-über-das-projekt) | [🧩 Seitenbereiche](#-seitenbereiche) |
| [📸 Galerie](#-galerie) | [📱 Responsives Design](#-responsives-design) |
| [🚀 Schnellstart](#-schnellstart) | [🧰 Tech-Stack](#-tech-stack) |
| [📂 Projektstruktur](#-projektstruktur) | [🎨 Design-System](#-design-system) |
| [🔧 Konfiguration](#-konfiguration) | [📄 Lizenz & Credits](#-lizenz--credits) |

---

## ✨ Über das Projekt

**LUSD (Life USD)** ist ein an den Dirham gekoppeltes Stablecoin-Projekt. Dieses Repository enthält die **öffentliche Landing-Page** — eine einzelne, durchgehend scrollende React-Anwendung, die Besucher von der ersten Überschrift bis zum Call-to-Action führt.

Die Seite besteht aus **14 eigenständigen Sektions-Komponenten**, die ein kleiner Orchestrator in [`App.tsx`](src/App.tsx) zusammensetzt. Jede Sektion steckt in einem `SectionOverlap`-Container, der der Seite ihren charakteristischen Look verleiht: Die Bereiche schieben sich leicht **übereinander**, mit abgerundeten oberen Ecken und aufsteigendem `z-index` — die ganze Seite liest sich wie ein Kartenstapel, der ausgeteilt wird.

### 🎯 Kernmerkmale

| | Merkmal | Beschreibung |
|:-:|---|---|
| 🎬 | **Bewegter Hero-Bereich** | Ein transparentes, loopendes WebM der 3D-LUSD-Münze läuft hinter der Überschrift — inklusive Autoplay-Wiederholung für restriktive Browser. |
| 🃏 | **Überlappende Sektionen** | Jeder Block überlappt den vorherigen (`-mt-10` + `rounded-t-4xl` + gestaffelter `z-index`) für ein geschichtetes, haptisches Scrollgefühl. |
| 🌗 | **Wechsel zwischen Hell und Dunkel** | Dunkle Blöcke (`#050505`) wechseln sich mit weißen ab und halten die lange Seite rhythmisch und lesbar. |
| 📱 | **Vollständig responsiv** | Ein eigener `xs`-Breakpoint und ein gemeinsamer `LayoutContainer` skalieren das Padding von 16 px auf Smartphones bis 160 px auf Ultrawide-Displays. |
| ♾️ | **CSS-Marquee** | Die Partner-Logo-Leiste läuft endlos über reine CSS-Keyframes — ohne JavaScript, ohne Ruckeln. |
| 📐 | **Höhenbewusster Hero** | Media Queries passen den CTA-Abstand im Hero auch an die Viewport-**Höhe** an, damit flache Querformat-Displays nutzbar bleiben. |
| 🧭 | **Anker-Navigation** | Der Sticky-Header verlinkt direkt auf jede Sektions-ID, mit `scroll-mt-28`-Versatz, damit nichts hinter der Leiste verschwindet. |
| ⚡ | **Blitzschneller Dev-Loop** | Vite 6 + SWC liefern nahezu sofortige Kaltstarts und Hot Module Replacement. |

---

## 🧩 Seitenbereiche

Die folgenden 14 Blöcke werden von [`App.tsx`](src/App.tsx) in genau dieser Reihenfolge gerendert. Die Spalte `id` ist der Anker, zu dem der Sticky-Header springt.

| # | Bereich | `id` | Komponente | Thema | Zweck |
|:-:|---|---|---|:-:|---|
| 1 | 🎬 Hero | `hero` | [`HeroSection`](src/components/HeroSection.tsx) | 🌑 | Überschrift, Münz-Video, primärer CTA |
| 2 | 🪙 Token Supply | `token` | [`TokenSupplySection`](src/components/TokenSupplySection.tsx) | 🌑 | Bindung, Supply-Kennzahlen, Explorer-Link |
| 3 | 💎 Core Benefits | `benefits` | [`CoreBenefitsSection`](src/components/CoreBenefitsSection.tsx) | ☀️ | Vier Gründe, warum es LUSD gibt |
| 4 | 🔐 Secure Transfer | `secure` | [`SecureTransferSection`](src/components/SecureTransferSection.tsx) | 🌑 | Das Zero-Risk-Übertragungsmodell (STS) |
| 5 | 🛒 How to Buy | `buy` | [`HowToBuySection`](src/components/HowToBuySection.tsx) | 🌑 | Kaufwege per Krypto und Fiat |
| 6 | 👥 For Whom | `for-whom` | [`ForWhomSection`](src/components/ForWhomSection.tsx) | ☀️ | Privatpersonen, Unternehmen, Börsen |
| 7 | 🤝 Ecosystem & Partners | `partners` | [`EcosystemPartnersSection`](src/components/EcosystemPartnersSection.tsx) | ☀️ | Endloses Partner-Logo-Marquee |
| 8 | 🌐 Global Expertise | `expertise` | [`GlobalExpertiseSection`](src/components/GlobalExpertiseSection.tsx) | 🌑 | Team-Referenzen und Hintergrund |
| 9 | ⚖️ Legal & Audit | `legal` | [`LegalAuditSection`](src/components/LegalAuditSection.tsx) | 🌑 | Audit, Gutachten, Registrierung |
| 10 | 📄 Whitepaper & Vision | `whitepaper` | [`WhitepaperVisionSection`](src/components/WhitepaperVisionSection.tsx) | ☀️ | Dokument-Download-Karten |
| 11 | 🎥 Media & Motion | `media` | [`MediaMotionSection`](src/components/MediaMotionSection.tsx) | ☀️ | Erklärvideo-Block |
| 12 | 📰 News & Transparency | `news` | [`NewsSection`](src/components/NewsSection.tsx) | 🌑 | Neuigkeiten und Marktaktivität |
| 13 | ❓ FAQ | `faq` | [`FAQSection`](src/components/FAQSection.tsx) | 🌑 | Accordion mit häufigen Fragen |
| 14 | 🚀 Join the Living Economy | `join` | [`JoinLivingEconomySection`](src/components/JoinLivingEconomySection.tsx) | 🌑 | Abschließender Call-to-Action |

> 🧭 Der Sticky-[`Header`](src/components/Header.tsx) erscheint ab **1310 px** und verlinkt auf `token`, `benefits`, `secure`, `buy`, `expertise`, `whitepaper` und `faq`.

---

## 📸 Galerie

### 🪙 Token Supply — Live-Bindung, On-Chain-Nachweis

<img src="docs/screenshots/token.webp" alt="Bereich Token Supply Overview" width="100%" />

> Kennzahlen, die aktuelle Bindung `Life USD = $1.001` und ein direkter Link in den Blockchain-Explorer.

<br />

### 💎 Core Benefits — warum es LUSD gibt

<img src="docs/screenshots/benefits.webp" alt="Bereich Core Benefits" width="100%" />

> Vier Vorteilskarten auf hellem Panel: vollständige Deckung, schneller Incident-Support, neutrale Jurisdiktion und rechtssichere internationale Abwicklung.

<br />

### 🔐 Secure Transfer System (STS)

<img src="docs/screenshots/secure.webp" alt="Bereich Secure Transfer System" width="100%" />

> Drei Übertragungsmethoden als dunkle Glaskarten — das Zero-Risk-Versprechen des Projekts.

<br />

### 🛒 How to Buy — Krypto oder Fiat

<img src="docs/screenshots/buy.webp" alt="Bereich How to Buy" width="100%" />

> Zwei Wege nebeneinander, jeweils als vertikale Schrittliste mit Punktmarkern und Verbindungslinie: USDT/USDC an einer Partner-DEX tauschen oder Fiat überweisen und Token in der Wallet empfangen.

<br />

### 👥 For Whom — drei Zielgruppen

<img src="docs/screenshots/for-whom.webp" alt="Bereich For Whom" width="100%" />

> Privatpersonen, Unternehmen und Börsen — jede Gruppe mit eigenem Einstiegspunkt ins Ökosystem.

<br />

### 🌐 Global Expertise — das Team dahinter

<img src="docs/screenshots/expertise.webp" alt="Bereich Global Expertise" width="100%" />

> Eine Referenzliste als Logo-Zeilen — Microsoft, GE, Blazarex, RWE, INSEAD.

<br />

### 🤝 Ecosystem & Partners

<img src="docs/screenshots/partners.webp" alt="Bereich Ecosystem und Partners" width="100%" />

> Ein unendliches CSS-Marquee mit Partner-Logos, von Rand zu Rand.

<br />

### ⚖️ Legal & Audit

<img src="docs/screenshots/legal.webp" alt="Bereich Legal und Audit" width="100%" />

> Smart-Contract-Audit, juristisches Gutachten (VAE) und Emittenten-Registrierung — offen veröffentlicht.

<br />

### 📄 Whitepaper & Vision

<img src="docs/screenshots/whitepaper.webp" alt="Bereich Whitepaper und Vision" width="100%" />

> Download-Karten für das Whitepaper und die ausführliche Präsentation.

<br />

### ❓ FAQ

<img src="docs/screenshots/faq.webp" alt="Bereich FAQ" width="100%" />

> Ein minimalistisches Accordion mit den drei Fragen, die jeder Besucher zuerst stellt.

<br />

### 🚀 Join the Living Economy

<img src="docs/screenshots/join.webp" alt="Abschließender Bereich Join the Living Economy" width="100%" />

> Der abschließende Call-to-Action — mit Kauf- und Kontaktweg.

---

## 📱 Responsives Design

Das Layout ist mobile-first aufgebaut und von **375-px-Smartphones** bis zu **Desktops ab 1920 px** geprüft.

<div align="center">
  <img src="docs/screenshots/m-hero.webp" alt="Mobiler Hero-Bereich" width="30%" />
  <img src="docs/screenshots/m-benefits.webp" alt="Mobile Core Benefits" width="30%" />
  <img src="docs/screenshots/m-buy.webp" alt="Mobiler Kaufbereich" width="30%" />
</div>

<div align="center"><sub>📱 Viewport in iPhone-Größe (390 × 844) — Hero, Vorteile und Kaufprozess</sub></div>

<br />

**Breakpoints** — zusätzlich zu den Tailwind-Standards kommt eine eigene `xs`-Stufe hinzu:

| Token | Breite | Zielgerät |
|---|---|---|
| `xs` | `480px` | 📱 Smartphones im Querformat / kleine Geräte |
| `sm` | `640px` | 📱 Kleine Tablets |
| `md` | `768px` | 📔 Tablets |
| `lg` | `1024px` | 💻 Laptops |
| `xl` | `1280px` | 🖥️ Desktops |
| `2xl` | `1536px` | 🖥️ Große Desktops |

**Horizontaler Rhythmus** — alle Sektionen teilen sich einen [`LayoutContainer`](src/components/LayoutContainer.tsx), sodass das Seiten-Padding an einer einzigen Stelle skaliert:

```
 16px  →   60px   →   80px   →  160px
< 640   ≥ 640     ≥ 1440     ≥ 1920
```

---

## 🚀 Schnellstart

### 📋 Voraussetzungen

- 🟢 **Node.js 18+** (Anforderung von Vite 6)
- 📦 **npm** (eine `package-lock.json` liegt im Repository)

### ⚡ Installation

```bash
git clone https://github.com/rodionspi/LUSD.git
```

```bash
cd LUSD && npm install
```

### 🔥 Entwicklung

```bash
npm run dev
```

> 🌐 Der Dev-Server startet unter **http://localhost:3000** und öffnet den Browser automatisch.

### 📦 Produktions-Build

```bash
npm run build
```

> 🎁 Das optimierte Bundle landet in **`build/`** (Target: `esnext`).

### 👀 Build lokal ansehen

```bash
npx vite preview --outDir build
```

### 📜 Verfügbare Skripte

| Skript | Befehl | Funktion |
|---|---|---|
| 🔥 Dev | `npm run dev` | Vite-Dev-Server auf Port 3000 mit HMR |
| 📦 Build | `npm run build` | Produktions-Bundle nach `build/` |

---

## 🧰 Tech-Stack

### 🏗️ Kern-Stack — worauf die Seite tatsächlich läuft

<div align="center">

| Ebene | Technologie | Version | Wofür |
|---|---|---|---|
| ⚛️ **UI** | [React](https://react.dev) | `18.3` | Komponentenmodell für die 14 Seitenbereiche |
| 🔷 **Sprache** | [TypeScript](https://www.typescriptlang.org/) | `5.x` | `strict`-Modus, Pfad-Alias `@/*` |
| ⚡ **Bundler** | [Vite](https://vitejs.dev) | `6.3.5` | Sofortiger Dev-Server, `esnext`-Ausgabe |
| 🦀 **Compiler** | [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react-swc) | `3.10` | Fast Refresh via SWC |
| 🎨 **Styling** | [Tailwind CSS](https://tailwindcss.com) | `4.1` | Utility-first, eingebunden über `@tailwindcss/vite` |
| 🎯 **Icons** | [lucide-react](https://lucide.dev) | `0.487` | Pfeil-Icons im FAQ-Accordion |

</div>

**Typografie** — [Inter Tight](https://fonts.google.com/specimen/Inter+Tight) und [Roboto](https://fonts.google.com/specimen/Roboto), geladen von Google Fonts mit `preconnect`-Hinweisen in [`index.html`](index.html).

### 📦 Installiert und bereit — noch nicht eingebunden

`package.json` bringt zusätzlich den kompletten **shadcn/ui**-Abhängigkeitssatz mit. Nichts unter `src/` importiert diese Pakete bislang, sie erhöhen die Bundle-Größe also nicht — sie liegen bereit, damit UI-Arbeit ohne eine weitere Installationsrunde starten kann:

<div align="center">

| Paket | Wofür |
|---|---|
| 🧱 [Radix UI](https://www.radix-ui.com/) *(28 Primitives)* | Barrierefreie Dialoge, Accordions, Tabs, Tooltips, Selects … |
| 📊 [Recharts](https://recharts.org) | Diagramme und Datenvisualisierung |
| 🎠 [Embla Carousel](https://www.embla-carousel.com/) | Touch-freundliche Slider |
| 📝 [react-hook-form](https://react-hook-form.com) · [input-otp](https://input-otp.rodz.dev/) | Formulare und OTP-Eingaben |
| 🔔 [Sonner](https://sonner.emilkowal.ski/) · [vaul](https://vaul.emilkowal.ski/) | Toasts und Drawer |
| 🌗 [next-themes](https://github.com/pacocoursey/next-themes) | Umschalten des Farbschemas |
| 🧰 [clsx](https://github.com/lukeed/clsx) · [tailwind-merge](https://github.com/dcastil/tailwind-merge) · [cva](https://cva.style/) | Zusammensetzen von Klassennamen |
| 📅 [react-day-picker](https://daypicker.dev/) · [cmdk](https://cmdk.paco.me/) | Datumsauswahl und Command-Palette |

</div>

> 💡 `npm prune` entfernt diese Pakete **nicht** — dafür müssen sie zuerst aus der `package.json` gestrichen werden.

---

## 📂 Projektstruktur

```
LUSD/
├── 📄 index.html                  # Einstiegs-HTML · Schriften · #root
├── ⚙️  vite.config.ts              # Plugins · Aliase · Port 3000 · outDir build/
├── 🎨 tailwind.config.ts          # Eigener xs-Breakpoint + Tailwind-Standards
├── 🔷 tsconfig.json               # strict TS · "@/*" → "./src/*"
│
├── 📁 public/
│   └── 🎬 media/coin.webm         # Transparenter 3D-Münz-Loop (Hero + Header)
│
└── 📁 src/
    ├── 🚀 main.tsx                # createRoot → <App />
    ├── 🧩 App.tsx                 # Sektions-Registry + SectionOverlap-Wrapper
    │
    ├── 📁 components/             # Eine Datei pro Seitenbereich
    │   ├── 🧭 Header.tsx                    # Sticky-Navigation (≥ 1310px)
    │   ├── 🎬 HeroSection.tsx               # Überschrift + Münz-Video + CTA
    │   ├── 🪙 TokenSupplySection.tsx        # Bindung, Supply-Kennzahlen, Explorer-Link
    │   ├── 💎 CoreBenefitsSection.tsx       # 4 Vorteilskarten
    │   ├── 🔐 SecureTransferSection.tsx     # STS — 3 Übertragungsmethoden
    │   ├── 🛒 HowToBuySection.tsx           # Kaufwege per Krypto & Fiat
    │   ├── 👥 ForWhomSection.tsx            # Privat · Unternehmen · Börsen
    │   ├── 🤝 EcosystemPartnersSection.tsx  # Endloses Partner-Marquee
    │   ├── 🌐 GlobalExpertiseSection.tsx    # Team-Referenzen
    │   ├── ⚖️  LegalAuditSection.tsx         # Audit · Gutachten · Registrierung
    │   ├── 📄 WhitepaperVisionSection.tsx   # Dokument-Download-Karten
    │   ├── 🎥 MediaMotionSection.tsx        # Erklärvideo-Block
    │   ├── 📰 NewsSection.tsx               # News- & Transparenz-Karten
    │   ├── ❓ FAQSection.tsx                # Accordion
    │   ├── 🚀 JoinLivingEconomySection.tsx  # Abschließender CTA
    │   └── 📐 LayoutContainer.tsx           # Gemeinsames responsives Padding
    │
    ├── 📁 assets/                 # Sektionsbilder & 3D-Renderings (PNG)
    ├── 📁 imports/                # Exportierte SVG-Pfaddaten
    └── 📁 styles/style.css        # Tailwind-Einstieg + Keyframes + Basisschrift
```

---

## 🎨 Design-System

### 🌈 Farbpalette

| Farbe | Hex | Rolle |
|:-:|---|---|
| 🔴 | `#A40808` | Primäres Markenrot — Gradient-Start, Akzente |
| 🔥 | `#E32829` | Signalrot — Pfeile, Hover, Highlights |
| 🌸 | `#FB5D5F` | Helles Rot — Ende des CTA-Gradienten |
| ⚫ | `#050505` | Sektionshintergrund (dunkle Blöcke) |
| ⬛ | `#000000` | Seitenhintergrund |
| ⬜ | `#FFFFFF` | Helle Blöcke, Primärtext auf Dunkel |
| 🩶 | `#E3E0D8` → `#273441` | Umgebungs-Gradient im Hero (100 px Gauß-Weichzeichner) |

### ✍️ Typografie

- **Display & Fließtext** — `Inter Tight`, global standardmäßig in Schnitt `700`
- **Sekundär** — `Roboto`
- **Hero-Skala** — `36px` → `62px` → `64px` → `82px` über die Breakpoints hinweg
- Überschriften nutzen `bg-clip-text`-Gradienten von Weiß nach Grau für einen metallischen Look

### 🎞️ Animation & Layout-Helfer

Alles steckt als reines CSS in [`style.css`](src/styles/style.css) — ohne Animationsbibliothek, ohne Scroll-Listener.

| Klasse | Verhalten | Status |
|---|---|:-:|
| `.partners-carousel` | `20s` lineares ∞-Marquee, `width: max-content` | ✅ im Einsatz |
| `.buy-connector-line` | Positioniert die vertikale Schrittverbindung in *How to Buy* | ✅ im Einsatz |
| `.hero-cta-spacing` | Fünf `max-height`-Queries (830 → 520 px), die den CTA-Abstand auf flachen Displays verringern | ✅ im Einsatz |
| `.forwhom-marquee` | `24s` lineares ∞-Marquee | 💤 definiert, ungenutzt |
| `.animate-slide-left` | `8s` linearer ∞-Ticker | 💤 definiert, ungenutzt |

### 🧱 Der Überlappungseffekt

```tsx
// App.tsx — jede Sektion außer der ersten rückt hoch und legt sich über die vorherige.
// hero, partners und media verzichten auf die abgerundete Oberkante.
const rounded = ["media", "partners", "hero"].includes(sectionKey) ? "" : "rounded-t-4xl";

className={`relative overflow-hidden ${rounded} scroll-mt-28
            ${isFirst ? "" : "-mt-10"} ${isLast ? "" : "pb-10"}`}
style={{ zIndex: index + 1 }}
```

---

## 🔧 Konfiguration

### 🛣️ Pfad-Alias

Alles unterhalb von `src/` lässt sich mit dem `@`-Präfix importieren — konfiguriert in [`vite.config.ts`](vite.config.ts) und [`tsconfig.json`](tsconfig.json):

```tsx
import logo from "@/assets/b6505861110d2a35b2b764cc806ab94081a10611.png";
```

### 🖥️ Dev-Server

```ts
server: { port: 3000, open: true }
```

### 📦 Build-Ausgabe

```ts
build: { target: "esnext", outDir: "build" }
```

### 📌 Versionierte Import-Aliase

`vite.config.ts` bildet zusätzlich versionierte Spezifizierer ab (z. B. `sonner@2.0.3` → `sonner`), damit Design-Tool-Exporte gegen die installierten Pakete auflösen, ohne jeden Import von Hand anzupassen.

---

## 📄 Lizenz & Credits

Dieses Repository enthält derzeit keine Lizenzdatei — damit sind **alle Rechte vorbehalten**. Füge eine `LICENSE` hinzu, wenn du das Projekt öffnen möchtest.

Material von Dritten, wie in [`src/Attributions.md`](src/Attributions.md) vermerkt:

- 🧱 Komponenten von [**shadcn/ui**](https://ui.shadcn.com/) — [MIT](https://github.com/shadcn-ui/ui/blob/main/LICENSE.md)
- 📷 Fotografien von [**Unsplash**](https://unsplash.com) — [Unsplash-Lizenz](https://unsplash.com/license)
- 🔤 Schriften von [**Google Fonts**](https://fonts.google.com) — Inter Tight & Roboto ([OFL](https://openfontlicense.org/))

---

<div align="center">

<img src="docs/assets/coin-static.png" alt="LUSD Münze" width="90" />

### 💫 Werde Teil der Living Economy

**Verbinde dich mit einer neuen Zahlungsinfrastruktur, in der Geld auf der Blockchain lebt.**

Gebaut mit ❤️ und ⚛️ React · [🇬🇧 English version](README.md)

</div>
