import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import Link from "next/link";
import { BrainCircuit } from "lucide-react";

const geist = Geist({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Document AI – ProcessPilot",
  description:
    "Upload business documents and extract structured data automatically using AI.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${geist.className} min-h-screen bg-slate-950 text-slate-100 antialiased`}
      >
        {/* Top navigation */}
        <header className="sticky top-0 z-50 border-b border-slate-800 bg-slate-950/80 backdrop-blur-md">
          <div className="max-w-6xl mx-auto px-6 h-14 flex items-center justify-between">
            <Link href="/dashboard" className="flex items-center gap-2.5 group">
              <div className="w-8 h-8 rounded-lg bg-violet-600 flex items-center justify-center group-hover:bg-violet-500 transition-colors">
                <BrainCircuit className="w-5 h-5 text-white" />
              </div>
              <span className="font-semibold text-white">
                Process<span className="text-violet-400">Pilot</span>
              </span>
              <span className="text-slate-500 text-sm ml-1">/ Document AI</span>
            </Link>
            <nav className="flex items-center gap-4 text-sm text-slate-400">
              <Link href="/dashboard" className="hover:text-white transition-colors">
                Dashboard
              </Link>
            </nav>
          </div>
        </header>

        <main className="max-w-6xl mx-auto px-6 py-10">{children}</main>
      </body>
    </html>
  );
}
