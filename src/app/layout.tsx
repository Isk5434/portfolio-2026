import type { Metadata } from "next";
import { Geist, Geist_Mono, Poly } from "next/font/google";
import "./globals.css";
import SmoothScrollProvider from "@/components/providers/SmoothScrollProvider";
import { LocaleProvider } from "@/lib/i18n";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const poly = Poly({
  variable: "--font-poly",
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin"],
});

// Public URL of the deployed site. Kept absolute (with the /portfolio-2026
// base path) because root-relative metadata URLs would drop the base path.
const SITE_URL = "https://isk5434.github.io/portfolio-2026/";
const OG_IMAGE = `${SITE_URL}og.png`;

const TITLE = "石川潮早 (Usa Ishikawa) — AI / Full-Stack Engineer | Portfolio";
const DESCRIPTION =
  "石川潮早（Usa Ishikawa）のポートフォリオ。名古屋市立大学の大学生エンジニアとして、LLM・Webアプリケーション・Physical AIの開発に取り組んでいます。Portfolio of Usa Ishikawa, a university student engineer at Nagoya City University working on LLMs, web applications, and Physical AI.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: DESCRIPTION,
  applicationName: "Usa Ishikawa Portfolio",
  authors: [{ name: "石川潮早 (Usa Ishikawa)", url: SITE_URL }],
  creator: "石川潮早 (Usa Ishikawa)",
  keywords: [
    "石川潮早",
    "石川 潮早",
    "Usa Ishikawa",
    "名古屋市立大学",
    "Nagoya City University",
    "AI Engineer",
    "Full-Stack Engineer",
    "LLM",
    "Physical AI",
    "Show-Harness",
    "ポートフォリオ",
    "Portfolio",
  ],
  alternates: { canonical: SITE_URL },
  robots: { index: true, follow: true },
  openGraph: {
    type: "profile",
    url: SITE_URL,
    siteName: "Usa Ishikawa Portfolio",
    title: TITLE,
    description: DESCRIPTION,
    locale: "en_US",
    alternateLocale: ["ja_JP"],
    firstName: "Usa",
    lastName: "Ishikawa",
    username: "isk5434",
    images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: "石川潮早 (Usa Ishikawa) — AI / Full-Stack Engineer" }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [OG_IMAGE],
  },
  // TODO(seo): Google Search Console の HTML タグ確認コードを受け取ったら
  // verification: { google: "<token>" } を追加する。
  // Tell Chrome & co. not to offer / auto-run page translation.
  other: {
    google: "notranslate",
  },
};

// Structured data (schema.org) so search engines and AI assistants can tie the
// name 石川潮早 / Usa Ishikawa to this page. Only publicly confirmed facts.
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${SITE_URL}#person`,
      name: "石川潮早",
      alternateName: ["石川 潮早", "Usa Ishikawa", "Ishikawa Usa"],
      url: SITE_URL,
      image: OG_IMAGE,
      jobTitle: "AI / Full-Stack Engineer",
      description:
        "名古屋市立大学 人文社会学部の大学生エンジニア。LLM・Webアプリケーション・Physical AIの開発に取り組む。University student engineer at Nagoya City University working on LLMs, web applications, and Physical AI.",
      affiliation: {
        "@type": "CollegeOrUniversity",
        name: "名古屋市立大学",
        alternateName: "Nagoya City University",
        url: "https://www.nagoya-cu.ac.jp/",
      },
      knowsAbout: [
        "Large Language Models",
        "Web Application Development",
        "Physical AI",
        "Robotics",
        "Vision-Language Models",
        "Machine Learning",
        "Next.js",
        "Python",
      ],
      award: ["デザインパテントコンテスト 優秀賞 (Design Patent Contest, Award of Excellence)"],
      sameAs: ["https://github.com/isk5434"],
    },
    {
      "@type": "ProfilePage",
      "@id": `${SITE_URL}#profile`,
      url: SITE_URL,
      name: TITLE,
      description: DESCRIPTION,
      inLanguage: ["en", "ja"],
      mainEntity: { "@id": `${SITE_URL}#person` },
      dateModified: "2026-12-09",
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}#website`,
      url: SITE_URL,
      name: "Usa Ishikawa Portfolio",
      inLanguage: ["en", "ja"],
      publisher: { "@id": `${SITE_URL}#person` },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      // Default locale is English; LocaleProvider updates this when switched.
      lang="en"
      // `translate="no"` + the `notranslate` class stop Chrome's "Translate this
      // page?" prompt and any automatic translation (the site has its own JA / EN toggle).
      translate="no"
      // Lenis tags <html> with `lenis` classes on mount, and browser extensions
      // inject attributes here too — both run before React hydrates, so the
      // <html> attributes legitimately differ. Scoped to this element only.
      suppressHydrationWarning
      className={`notranslate ${geistSans.variable} ${geistMono.variable} ${poly.variable} antialiased`}
    >
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />
        <LocaleProvider>
          <SmoothScrollProvider>{children}</SmoothScrollProvider>

          {/* Landscape guard — phones must stay in portrait to view the site. */}
          <div
            className="rotate-lock"
            role="alertdialog"
            aria-label="Please rotate your device to portrait"
          >
            <svg
              className="rotate-lock__icon"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <rect x="7" y="2" width="10" height="20" rx="2.2" />
              <line x1="11" y1="18.5" x2="13" y2="18.5" />
            </svg>
            <p className="rotate-lock__title">画面を縦にしてご覧ください</p>
            <p className="rotate-lock__hint">Please rotate to portrait</p>
          </div>
        </LocaleProvider>
      </body>
    </html>
  );
}
