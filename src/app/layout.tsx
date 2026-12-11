import type { Metadata } from "next";
import "./globals.css";
import { Inter, Noto_Sans_JP } from "next/font/google";
import Footer from "@/components/footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const notoJP = Noto_Sans_JP({
  subsets: ["latin"],
  weight: ["300", "400", "500", "700"],
  variable: "--font-notojp",
  display: "swap",
});

export const metadata: Metadata = {
  title: "@copilot_shogo — Portfolio",
  description: "Designing the Future of Visual Storytelling",
  icons: { icon: "/favicon.ico" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${notoJP.variable}`}>
      <body>
        {children}
        <Footer />
      </body>
    </html>
  );
}
