import type { Metadata } from "next";
import "./globals.css";
import { Geist } from "next/font/google";
import ArrowUp from "./elements/arrow";
import { ThemeProvider } from "./providers/theme-provider";
const funnel_display = Geist({ subsets: ["latin"], weight: "400" });

export const metadata: Metadata = {
  metadataBase: new URL("https://www.ayuar.dev"),
  title: {
    default: "Ayush Kumar - Portfolio",
    template: "%s - Portfolio",
  },
  description: "Ayush Kumar's Portfolio",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${funnel_display.className}`}>
        <ArrowUp />
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
