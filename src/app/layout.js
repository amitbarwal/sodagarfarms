import "./globals.css";
import { CartProvider } from "@/context/CartContext";
import { StoreSettingsProvider } from "@/context/StoreSettingsContext";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://sodagarfarms.com";

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Sodagar Farms | Pure, Natural & Organic Artisanal Bee Honey",
    template: "%s | Sodagar Farms",
  },
  description:
    "Sodagar Farms - 100% Raw, Unheated, Unfiltered Artisanal Bee Honey and Virgin Raw Honeycomb. Direct from ethical apiaries. Lab Tested Pure.",
  keywords: [
    "sodagar farms",
    "raw honey",
    "pure organic honey",
    "acacia honey",
    "raw honeycomb",
    "unpasteurized honey",
    "wildflower honey",
    "Lab tested honey",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    siteName: "Sodagar Farms",
    title: "Sodagar Farms | Pure, Natural & Organic Artisanal Bee Honey",
    description:
      "100% Raw, Unheated, Unfiltered Artisanal Bee Honey straight from ethical apiaries to your glass jar. Lab Tested Pure.",
    images: [
      {
        url: "/images/hero-honey.jpg",
        width: 1200,
        height: 630,
        alt: "Sodagar Farms Pure Raw Bee Honey",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sodagar Farms | Pure, Natural & Organic Artisanal Bee Honey",
    description: "100% Raw, Cold-Extracted & Lab Tested Artisanal Bee Honey.",
    images: ["/images/hero-honey.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: "/images/logo-transparent.png",
    apple: "/images/logo-transparent.png",
  },
};

const jsonLdData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${siteUrl}/#organization`,
      name: "Sodagar Farms",
      url: siteUrl,
      logo: `${siteUrl}/images/logo.png`,
      description: "Artisanal nomad beekeeping producing 100% pure, natural, and organic raw honey.",
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "customer service",
        email: "orders@sodagarfarms.com",
      },
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: "Sodagar Farms",
      publisher: {
        "@id": `${siteUrl}/#organization`,
      },
    },
  ],
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#063A23",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth bg-[#FAF8F5]">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdData) }}
        />
      </head>
      <body className="antialiased bg-[#FAF8F5] text-[#063A23] min-h-screen flex flex-col font-sans selection:bg-[#C69214]/25 selection:text-[#063A23]">
        <StoreSettingsProvider>
          <CartProvider>{children}</CartProvider>
        </StoreSettingsProvider>
      </body>
    </html>
  );
}
