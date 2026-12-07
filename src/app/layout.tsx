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
  title: "ASUS ROG Strix G16 | Eclipse Gray · Volt Green Edition",
  description:
    "Discover the ASUS ROG Strix G16 gaming laptop. Configure Intel Core HX CPUs, NVIDIA GeForce RTX GPUs, DDR5 memory, and 240Hz ROG Nebula Display with live pricing powered by Next.js, FastAPI, and PostgreSQL.",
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
      <body className="font-sans antialiased bg-[#07080b] text-[#f3f5f8] selection:bg-[#ff004c] selection:text-white">
        {children}
      </body>
    </html>
  );
}
