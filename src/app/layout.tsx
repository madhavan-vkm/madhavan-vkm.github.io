import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { BackgroundArt } from "@/components/TelecomArt";
import { contact, currentRole, site } from "@/data/profile";

const inter = Inter({ subsets: ["latin"], display: "swap", variable: "--font-sans" });

const fullTitle = `${site.name.toUpperCase()} | ${site.title}`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: fullTitle, template: `%s | ${site.name.toUpperCase()} — Senior Telecom Expert` },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  keywords: [
    "Madhavan V",
    "Senior Telecom Expert",
    "Packet Core",
    "5G Core",
    "IN Charging",
    "Ericsson Charging System",
    "OSS/BSS",
    "Service Assurance",
    "Telecom Security",
    "MBSS",
    "Anritsu MasterClaw",
    "Telecom Consultant Netherlands",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "profile",
    url: site.url,
    siteName: `${site.name} — Senior Telecom Expert`,
    title: fullTitle,
    description: site.description,
    locale: site.locale,
    firstName: "Madhavan",
    lastName: "V",
    images: [{ url: site.ogImage, width: 1200, height: 630, alt: fullTitle, type: "image/jpeg" }],
  },
  twitter: {
    card: "summary_large_image",
    title: fullTitle,
    description: site.description,
    images: [site.ogImage],
  },
  robots: { index: true, follow: true },
  icons: { icon: "/favicon.svg", apple: "/images/madhavan-v.jpg" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#0b1f3a" },
    { media: "(prefers-color-scheme: dark)", color: "#08111e" },
  ],
};

const personLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  url: site.url,
  image: `${site.url}${site.photoJpg}`,
  jobTitle: currentRole.designation,
  description: site.description,
  worksFor: { "@type": "Organization", name: currentRole.company },
  address: { "@type": "PostalAddress", addressLocality: "Chennai", addressCountry: "IN" },
  sameAs: [contact.linkedin],
  knowsAbout: ["Packet Core", "5G Core", "IN Charging", "OSS/BSS Service Assurance", "Telecom Security", "Diameter", "SS7"],
};

// Runs before paint so the chosen theme never flashes.
const themeScript = `(function(){try{var t=localStorage.getItem('theme');if(!t){t=window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'}document.documentElement.dataset.theme=t}catch(e){}})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable} data-theme="light" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personLd) }} />
      </head>
      <body>
        <a href="#main" className="skip-link">Skip to content</a>
        <BackgroundArt />
        <div className="page">
          <Header />
          <main id="main">{children}</main>
        </div>
        <Footer />
      </body>
    </html>
  );
}
