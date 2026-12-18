import type { Metadata, Viewport } from "next";
import "./globals.css";

import MeshBackground from "@/components/common/MeshBackground";
import SmoothScroll from "@/components/common/SmoothScroll";
import CustomCursor from "@/components/common/CustomCursor";
import MouseSpotlight from "@/components/common/MouseSpotlight";
import ScrollProgress from "@/components/common/ScrollProgress";

import {
  nunito,
  kalam,
  jetbrainsMono,
  display,
  creative,
  caveat,
  jakarta,
} from "@/lib/fonts";
import { SITE_EMAIL, SITE_URL } from "@/lib/constants";

export const viewport: Viewport = {
  themeColor: "#FFF8F6",
  width: "device-width",
  initialScale: 1,
};

const siteTitle = "Pooja Daki — Full-Stack & Frontend Developer | Web Development Services";
const siteDescription =
  "Portfolio of Pooja Daki — Full Stack & Frontend Developer offering web development services, business websites, landing pages, and web applications. Open to full-time roles and freelance projects.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: siteTitle,
  description: siteDescription,
  authors: [{ name: "Pooja Daki", url: SITE_URL }],
  creator: "Pooja Daki",
  alternates: {
    canonical: "/",
  },
  keywords: [
    "Pooja Daki",
    "Frontend Developer",
    "Full-Stack Developer",
    "Freelance Web Developer",
    "Web Development Services",
    "Landing Page Development",
    "Business Website Development",
    "Portfolio Website Development",
    "React 19",
    "Next.js 15",
    "TypeScript",
    "Portfolio",
  ],
  openGraph: {
    type: "website",
    url: SITE_URL,
    title: siteTitle,
    description: siteDescription,
    siteName: "Pooja Daki Portfolio",
    locale: "en_US",
    images: [
      {
        url: "/hero-anime.png",
        width: 1024,
        height: 682,
        alt: "Pooja Daki — Full-Stack & Frontend Developer Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
    images: ["/hero-anime.png"],
  },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Pooja Daki",
  jobTitle: "Full-Stack & Frontend Developer",
  url: SITE_URL,
  email: SITE_EMAIL,
  sameAs: [
    "https://github.com/pohh09",
    "https://www.linkedin.com/in/pooja-daki/",
  ],
  knowsAbout: [
    "Next.js",
    "React",
    "TypeScript",
    "Node.js",
    "Express.js",
    "MongoDB",
    "Tailwind CSS",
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
      className={`${nunito.variable} ${kalam.variable} ${display.variable} ${creative.variable} ${caveat.variable} ${jakarta.variable} ${jetbrainsMono.variable} ${nunito.className}`}
    >
      <body className="bg-[#FFF8F6] text-[#2E2234] antialiased selection:bg-[#FF5E86]/20 selection:text-[#FF5E86] min-h-screen">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <SmoothScroll>
          <ScrollProgress />
          <CustomCursor />
          <MouseSpotlight />
          <MeshBackground />
          {children}
        </SmoothScroll>
      </body>
    </html>
  );
}
