import type { Metadata } from "next";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "The Truth Behind Everything",
  description:
    "An open-source, evidence-first public-interest research and fact-checking project by Kunal.",
  metadataBase: new URL("https://example.com"),
  openGraph: {
    title: "The Truth Behind Everything",
    description:
      "Claims, context, counter-evidence, and transparent sourcing.",
    type: "website"
  }
};

export default function RootLayout({
  children
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
