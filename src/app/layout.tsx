import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Inter, Instrument_Serif } from "next/font/google";
import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";
import { Cursor } from "@/components/cursor";
import { ChatAssistant } from "@/components/chat-assistant";
import { site } from "@/lib/site";
import { socials } from "@/lib/social";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  preload: false, // only code blocks use it now, so it loads on the pages that show code
});

// Body, navigation, buttons and labels. Self-hosted by next/font at build time: no request to Google at runtime.
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const serif = Instrument_Serif({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: "400",
  style: "italic", // .serif is always italic; the upright cut was downloaded but never used
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: `%s | ${site.name}` },
  description: site.description,
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  // favicon.ico is picked up from this folder; the rest live in public/ so their URLs never change between builds.
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/icon.png", type: "image/png", sizes: "512x512" },
    ],
    apple: [{ url: "/apple-icon.png", sizes: "180x180" }],
  },
  // No url here: each page sets its own og:url, so pages without one (the 404) do not claim the homepage.
  openGraph: { type: "website", siteName: site.name, title: site.title, description: site.description, locale: "en_US" },
  twitter: { card: "summary_large_image", title: site.title, description: site.description },
};

export const viewport: Viewport = { themeColor: "#060606" };

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": `${site.url}/#person`,
  name: site.name,
  alternateName: "Kundurru Ashok Reddy", // surname-first order, common in India
  url: site.url,
  image: `${site.url}/ashok-reddy-kundurru.png`,
  jobTitle: ["Co-Founder", "Full-Stack Developer", "AI Engineer"],
  worksFor: {
    "@type": "Organization",
    "@id": "https://emasattendance.com/#organization",
    name: "EMAS Attendance",
    url: "https://emasattendance.com/",
    founder: { "@id": `${site.url}/#person` },
  },
  email: `mailto:${site.email}`,
  description: site.description,
  // Only technologies shown in the portfolio's own project stacks and case studies.
  knowsAbout: [
    "Full-stack development",
    "Next.js",
    "React",
    "TypeScript",
    "Tailwind CSS",
    "Java",
    "Spring Boot",
    "Python",
    "FastAPI",
    "PostgreSQL",
    "Redis",
    "REST APIs",
    "Multi-tenant SaaS",
    "Capacitor",
    "Computer vision",
    "Optical character recognition",
    "On-device machine learning",
    "ONNX Runtime",
  ],
  sameAs: socials.filter((s) => s.primary).map((s) => s.href),
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${site.url}/#website`,
  url: site.url,
  name: site.name,
  description: site.description,
  inLanguage: "en",
  publisher: { "@id": `${site.url}/#person` },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} ${geistSans.variable} ${geistMono.variable} ${serif.variable} h-full antialiased`} suppressHydrationWarning>
      <head>
        {/* One object per script: some browser tools crash on a JSON-LD array (r["@context"] is undefined). */}
        {[personJsonLd, websiteJsonLd].map((ld) => (
          <script key={ld["@id"]} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, "\\u003c") }} />
        ))}
      </head>
      <body className="flex min-h-full flex-col font-sans">
        <a
          href="#main"
          className="focus:bg-accent focus:text-accent-fg sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[70] focus:px-3 focus:py-2"
        >
          Skip to content
        </a>
        <Cursor />
        <Nav />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
        <ChatAssistant />
      </body>
    </html>
  );
}
