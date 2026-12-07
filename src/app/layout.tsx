import type { Metadata } from "next";
import { JetBrains_Mono, Orbitron, Space_Grotesk } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  weight: ["400", "500", "600", "700"],
});

const orbitron = Orbitron({
  subsets: ["latin"],
  variable: "--font-orbitron",
  weight: ["600", "700", "800", "900"],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "ASUS ROG Strix G16 (2025) G615JMX-0071C14900HX | Official Showcase",
  description:
    "Explore the ASUS ROG Strix G16 (2025) G615JMX-0071C14900HX: Intel Core i9-14900HX, NVIDIA GeForce RTX 5060 115W TGP, 16-inch 2.5K 300Hz ROG Nebula Display, 512GB–2TB PCIe 4.0 SSD, End-to-End Vapor Chamber Cooling, Wi-Fi 7, and Thunderbolt 4.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${orbitron.variable} ${jetbrainsMono.variable} dark`}
    >
      <body className="font-sans antialiased bg-[#0F1115] text-[#F4F6F9] selection:bg-[#FF004C] selection:text-white">
        {children}
      </body>
    </html>
  );
}
