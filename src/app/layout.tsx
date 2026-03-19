import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "SIDE HUSTLE FINDER — AI Money Opportunity Scanner", description: "Your skills are worth more than your 9-5 pays you." };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en" className="h-full antialiased"><body className="min-h-full flex flex-col bg-[#111111] text-[#F8FAFC] font-sans">{children}</body></html>;
}
