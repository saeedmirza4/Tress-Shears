import type { Metadata } from "next";
import { Playfair_Display, Lato } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap",
});

const lato = Lato({
  subsets: ["latin"],
  weight: ["300", "400", "700"],
  variable: "--font-lato",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Tress and Shears Hair Salon | Atlanta, GA — Your Time is Valued. Your Hair is Our Art.",
  description:
    "Tress and Shears is a perfect 5-star boutique hair salon in Atlanta, GA. Owner and master stylist Shimeka delivers prompt, professional, and beautifully flawless results every appointment.",
  keywords: [
    "hair salon Atlanta",
    "boutique hair salon Atlanta GA",
    "natural hair stylist Atlanta",
    "silk press Atlanta",
    "Tress and Shears",
    "Shimeka hair stylist",
    "Larkin on Memorial hair salon",
  ] as unknown as string,
  authors: [{ name: "Tress and Shears Hair Salon" }],
  openGraph: {
    title: "Tress and Shears Hair Salon | Atlanta, GA",
    description:
      "Experience the boutique salon difference. Your time is valued. Your hair is our art. Book with master stylist Shimeka today.",
    url: "https://tressandshears.com",
    siteName: "Tress and Shears Hair Salon",
    images: [
      {
        url: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=1200&q=80",
        width: 1200,
        height: 630,
        alt: "Tress and Shears Hair Salon Atlanta",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Tress and Shears Hair Salon | Atlanta, GA",
    description:
      "Boutique hair salon in Atlanta. Perfect 5-star rating. Book your appointment with stylist Shimeka.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${lato.variable}`}>
      <body className="antialiased">{children}</body>
    </html>
  );
}
