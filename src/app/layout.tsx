import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://hiraya-banaue.vercel.app"),
  title: "HIRAYA — A Taste Above the Clouds | Banaue, Ifugao",
  description:
    "A cinematic Filipino destination restaurant nestled above the Banaue Rice Terraces in Ifugao, Philippines. Rooted in tradition. Elevated by nature.",
  keywords: [
    "HIRAYA",
    "Banaue restaurant",
    "Ifugao dining",
    "Filipino fine dining",
    "Banaue Rice Terraces",
    "Filipino heritage cuisine",
  ],
  openGraph: {
    title: "HIRAYA — A Taste Above the Clouds",
    description:
      "Discover the soul of Filipino cuisine, embraced by the mountains of Ifugao. Journey from early morning mist to lantern-lit evening.",
    type: "website",
    locale: "en_PH",
    siteName: "HIRAYA",
    images: [
      {
        url: "/images/banaue-master.webp",
        width: 1920,
        height: 1442,
        alt: "Batad and Banaue Rice Terraces in Ifugao, Philippines overlooking the mountain valley",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "HIRAYA — A Taste Above the Clouds",
    description: "Premium Filipino destination dining above the Banaue Rice Terraces.",
    images: ["/images/banaue-master.webp"],
  },
};

export const viewport: Viewport = {
  themeColor: "#101E1B",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${manrope.variable}`}>
      <body className="font-sans bg-midnight-forest text-mist-white antialiased selection:bg-harvest-gold selection:text-midnight-forest">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[200] focus:bg-harvest-gold focus:text-midnight-forest focus:px-4 focus:py-2 focus:text-xs focus:uppercase focus:tracking-widest"
        >
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
