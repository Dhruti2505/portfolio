import type { Metadata } from "next";
import { Bricolage_Grotesque, Figtree } from "next/font/google";
import { profile } from "@/data/portfolio";
import { introScript } from "@/lib/introScript";
import { themeScript } from "@/lib/themeScript";
import "./globals.css";

const figtree = Figtree({ variable: "--font-figtree", subsets: ["latin"] });
const bricolage = Bricolage_Grotesque({ variable: "--font-bricolage", subsets: ["latin"] });

const title = `${profile.name} | ${profile.role}`;

export const metadata: Metadata = {
  title,
  description: profile.tagline,
  openGraph: { title, description: profile.tagline, type: "website" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" suppressHydrationWarning className={`${figtree.variable} ${bricolage.variable} antialiased`}>
      <body>
        <script dangerouslySetInnerHTML={{ __html: `${themeScript}\n${introScript}` }} />
        {/* Motion renders entrance elements hidden, so show them when scripts are off. */}
        <noscript>
          <style>{`[data-animate]{opacity:1!important;transform:none!important}.intro{display:none}`}</style>
        </noscript>
        {children}
      </body>
    </html>
  );
}
