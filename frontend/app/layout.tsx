import type { Metadata } from "next";
import { Inter, DM_Serif_Display, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const dmSerif = DM_Serif_Display({
  weight: "400",
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-dm-serif",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
});

const siteUrl = "https://thesis-defender-jadm.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "ThesisDefender — Adversarial Multi-Agent Reasoning by Sree Naresh A",
  description:
    "ThesisDefender by Sree Naresh A (SreeNaresh1) is an adversarial multi-agent AI system built for the Microsoft Agents League that steel-mans a claim, attacks it, and exposes the weakest link.",
  authors: [{ name: "Sree Naresh A", url: "https://sreenaresh1.github.io/" }],
  creator: "Sree Naresh A",
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: "ThesisDefender",
    title: "ThesisDefender — Adversarial Multi-Agent Reasoning by Sree Naresh A",
    description:
      "Arguments enter. Only the strongest survive. An adversarial multi-agent AI app built by Sree Naresh A for the Microsoft Agents League.",
  },
  twitter: {
    card: "summary",
    title: "ThesisDefender — by Sree Naresh A",
    description:
      "Adversarial multi-agent reasoning app that steel-mans a claim, attacks it, and surfaces the weakest assumption.",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "ThesisDefender",
  url: siteUrl,
  applicationCategory: "DeveloperApplication",
  operatingSystem: "Web",
  description:
    "Adversarial multi-agent AI reasoning app that steel-mans a claim, attacks it, and exposes the weakest link. Built for the Microsoft Agents League.",
  sameAs: "https://github.com/SreeNaresh1/ThesisDefender",
  author: {
    "@type": "Person",
    "@id": "https://sreenaresh1.github.io/#person",
    name: "Sree Naresh A",
    alternateName: "SreeNaresh1",
    url: "https://sreenaresh1.github.io/",
    sameAs: [
      "https://github.com/SreeNaresh1",
      "https://www.linkedin.com/in/sreenaresh1/",
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${dmSerif.variable} ${jetbrainsMono.variable} font-sans`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
