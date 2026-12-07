import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Geist } from "next/font/google";
import ArrowUp from "./elements/arrow";
import { ThemeProvider } from "./providers/theme-provider";
const funnel_display = Geist({ subsets: ["latin"], weight: "400" });

const SITE = "https://www.ayuar.dev";
const title = "Ayush Kumar - Portfolio";
const description =
  "Ayush Kumar is a backend engineer building agentic AI systems, RAG pipelines and scalable backend services with Python, FastAPI, LangGraph and PostgreSQL.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: { default: title, template: "%s - Portfolio" },
  description,
  alternates: { canonical: "/" },
  // opengraph-image.tsx is merged into these automatically
  openGraph: {
    type: "website",
    url: "/",
    siteName: "AYUAR",
    locale: "en_US",
    title,
    description,
  },
  twitter: { card: "summary_large_image", title, description },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#000000" },
  ],
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Ayush Kumar",
  alternateName: "AYUAR",
  url: SITE,
  jobTitle: "Backend Engineer",
  worksFor: { "@type": "Organization", name: "L&T Technology Services" },
  description,
  sameAs: [
    "https://github.com/ayush9h",
    "https://www.linkedin.com/in/ayush-kumar-88b883239/",
    "https://leetcode.com/u/ayukr_2002/",
    "https://codeforces.com/profile/ayush2025/",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${funnel_display.className}`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <ArrowUp />
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
