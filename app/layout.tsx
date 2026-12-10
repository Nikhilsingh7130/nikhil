import type { Metadata } from "next";
import { Geist, Geist_Mono,JetBrains_Mono, Bricolage_Grotesque } from "next/font/google";
import "./globals.css";
import { profile } from "@/data/site";
const sans = Geist({ subsets: ["latin"], variable: "--font-sans" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono" });
const serif = Bricolage_Grotesque({ subsets: ["latin"], weight: "400", variable: "--font-serif" });
const title = `${profile.name} — Full Stack Developer`;
const description = `${profile.name} is a computer science student at KIET building practical full-stack web applications, with interests in backend, cloud and automation.`;
export const metadata: Metadata = { title, description, openGraph: { title, description, type: "website", siteName: profile.name }, twitter: { card: "summary_large_image", title, description } };
export const viewport = { themeColor: "#0b0b0b" };
const themeScript = `try{var t=localStorage.getItem("theme");if(t)document.documentElement.dataset.theme=t}catch(e){}`;
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable} ${serif.variable}`} suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: themeScript }} /></head>
      <body className="font-sans">{children}</body>
    </html>
  );
}
