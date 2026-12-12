import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";
import ContactDock from "./components/ContactDock";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  weight: ["300", "400", "600", "700", "800", "900"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Juan Portfolio",
  description: "AI Product Engineer. Building full-stack AI products at Pursuit. Former technical recruiter turned engineer. New York, NY.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${outfit.variable} antialiased`}>
      <body>
        {children}
        <ContactDock />
      </body>
    </html>
  );
}
