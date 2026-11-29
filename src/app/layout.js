import "./globals.css";
import { SiteFooter, SiteHeader, WhatsAppDock } from "./site-components";
import SplashScreen from "./splash-screen";
import StructuredData from "./structured-data";

export const metadata = {
  metadataBase: new URL("https://jantaplaster.com"),
  title: {
    default: "Janta Plaster & Hardware | False Ceiling & POP Contractor in Jalgaon",
    template: "%s | Janta Plaster & Hardware Jalgaon",
  },
  description:
    "Jalgaon’s authorized dealer and turnkey contractor for Saint-Gobain Gyproc false ceilings, Sakarni POP, heavy GI channels & luxury UV marble panels since 1996. Wholesale depot in Mehrun, Jalgaon. Call +91 86240 93996.",
  keywords: [
    "False ceiling Jalgaon",
    "False ceiling contractor Jalgaon",
    "POP material Jalgaon",
    "Saint Gobain Gyproc dealer Jalgaon",
    "Gyproc gypsum board price Jalgaon",
    "Sakarni POP wholesale Jalgaon",
    "Heavy GI channel framing Jalgaon",
    "UV marble sheet Jalgaon",
    "WPC charcoal fluted louvers Jalgaon",
    "Janta Plaster Hardware Mehrun",
    "Janta Plaster Jalgaon",
    "Ceiling contractor near me Jalgaon",
    "Best POP karigar Jalgaon",
    "Turnkey false ceiling Bhusawal",
    "Gypsum ceiling design living room Jalgaon",
    "Building materials store Mehrun Jalgaon",
  ],
  authors: [{ name: "Janta Plaster & Hardware", url: "https://jantaplaster.com" }],
  creator: "Janta Plaster & Hardware",
  publisher: "Janta Plaster & Hardware Jalgaon",
  formatDetection: {
    telephone: true,
    address: true,
    email: true,
  },
  alternates: {
    canonical: "https://jantaplaster.com",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://jantaplaster.com",
    siteName: "Janta Plaster & Hardware | Jalgaon",
    title: "Janta Plaster & Hardware | False Ceiling & POP Contractor in Jalgaon",
    description:
      "Authorized Saint-Gobain Gyproc dealer & contractor. 28+ years serving Jalgaon with genuine false ceiling materials, Sakarni POP, and UV marble panels.",
    images: [
      {
        url: "/images/hero-ceiling.jpg",
        width: 1200,
        height: 630,
        alt: "Luxury Gypsum False Ceiling with Cove Lighting - Janta Plaster Jalgaon",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Janta Plaster & Hardware | False Ceiling Contractor Jalgaon",
    description:
      "Authorized Saint-Gobain Gyproc dealer & contractor in Mehrun, Jalgaon. Turnkey false ceilings, Sakarni POP, and building materials.",
    images: ["/images/hero-ceiling.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/brand/jp-mark.svg",
    shortcut: "/brand/jp-mark.svg",
    apple: "/brand/jp-mark.svg",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="h-full scroll-smooth antialiased">
      <head>
        {/* Local Geo-Targeting Tags for Jalgaon, Maharashtra */}
        <meta name="geo.region" content="IN-MH" />
        <meta name="geo.placename" content="Jalgaon, Maharashtra" />
        <meta name="geo.position" content="20.9980;75.5667" />
        <meta name="ICBM" content="20.9980, 75.5667" />
        <StructuredData />
      </head>
      <body className="min-h-full flex flex-col bg-slate-50 text-slate-900 selection:bg-amber-200 selection:text-slate-950">
        <SplashScreen />
        <SiteHeader />
        <div className="flex-1">{children}</div>
        <SiteFooter />
        <WhatsAppDock />
      </body>
    </html>
  );
}
