import type { Metadata } from "next";
import { Bebas_Neue, Caveat, Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { MotionProvider } from "@/components/MotionPrimitives";
import { SmoothScrollProvider } from "@/hooks/smoothScroll";
import { BackgroundEffects } from "@/components/BackgroundEffects";
import { ScrollRingButton } from "@/components/ScrollRingButton";
import { CustomCursor } from "@/components/CustomCursor";
import { AmbientSpotlight } from "@/components/AmbientSpotlight";
import { ScrollProgressBar } from "@/components/ScrollProgressBar";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { profile } from "@/data/profile";

const bebasNeue = Bebas_Neue({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-bebas",
  display: "swap",
});

const caveat = Caveat({
  subsets: ["latin"],
  weight: ["500", "600"],
  variable: "--font-caveat",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://pritamhere.tech"),
  alternates: {
    canonical: "/",
  },
  title: {
    default: `${profile.fullName} — ${profile.title}`,
    template: `%s | ${profile.fullName}`,
  },
  description: `${profile.brandStatement} — ${profile.heroDescription} Portfolio of ${profile.fullName}, Computer Science and Engineering undergraduate at AIUB focused on AI, ML, NLP, LLMs, Explainable AI, and Full-Stack Development.`,
  keywords: [
    "Debabrata Pritam",
    "AI & ML Engineer",
    "Full-Stack Developer",
    "AIUB",
    "Explainable AI",
    "Machine Learning",
    "Portfolio",
    "pritamhere.tech",
  ],
  authors: [{ name: profile.fullName }],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://pritamhere.tech",
    siteName: profile.fullName,
    title: `${profile.fullName} — ${profile.brandStatement}`,
    description: profile.supportingStatement,
    images: [
      {
        url: profile.photo.src,
        width: profile.photo.width,
        height: profile.photo.height,
        alt: profile.photo.alt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${profile.fullName} — ${profile.brandStatement}`,
    description: profile.supportingStatement,
    images: [profile.photo.src],
  },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.fullName,
  jobTitle: profile.title,
  url: "https://pritamhere.tech",
  email: "mailto:pritamdebabrata@gmail.com",
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: profile.university,
  },
  address: {
    "@type": "PostalAddress",
    addressLocality: "Dhaka",
    addressCountry: "BD",
  },
  sameAs: [
    "https://github.com/PritamHeree",
    "https://www.linkedin.com/in/debabrata-pritam/",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} ${caveat.variable} ${bebasNeue.variable}`}
    >
      <body className="min-h-screen bg-[#070709] text-[#EAE5E6] antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <MotionProvider>
          <SmoothScrollProvider>
            <a
              href="#main-content"
              className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[120] focus:rounded-[2px] focus:bg-[#800E20] focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:font-semibold focus:text-[#EAE5E6]"
            >
              Skip to main content
            </a>
            <ScrollProgressBar />
            <ScrollRingButton />
            <AmbientSpotlight />
            <CustomCursor />
            <BackgroundEffects />
            <div className="relative flex min-h-screen flex-col overflow-x-clip">
              <Navbar />
              <div id="main-content" className="relative flex-1">
                {children}
              </div>
              <Footer />
            </div>
          </SmoothScrollProvider>
        </MotionProvider>
      </body>
    </html>
  );
}
