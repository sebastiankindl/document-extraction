import UploadDropzone from "@/components/UploadDropzone";
import { FileText, Zap, Shield, BarChart3 } from "lucide-react";

const features = [
  {
    icon: <Zap className="w-5 h-5 text-violet-400" />,
    title: "AI-Powered Extraction",
    description: "GPT-4o with Structured Outputs ensures consistent, typed results every time.",
  },
  {
    icon: <FileText className="w-5 h-5 text-violet-400" />,
    title: "Multi-Format Support",
    description: "Invoices, contracts, offers, and delivery notes — all handled automatically.",
  },
  {
    icon: <Shield className="w-5 h-5 text-violet-400" />,
    title: "OCR Fallback",
    description: "Scanned documents are processed via Tesseract OCR when native parsing fails.",
  },
  {
    icon: <BarChart3 className="w-5 h-5 text-violet-400" />,
    title: "Structured Output",
    description: "Field-by-field table and raw JSON viewer for every extraction.",
  },
];

export default function DashboardPage() {
  return (
    <div className="space-y-12">
      {/* Hero */}
      <div className="text-center space-y-4 pt-4">
        <div className="inline-flex items-center gap-2 bg-violet-500/10 border border-violet-500/20 text-violet-300 text-xs font-medium px-4 py-1.5 rounded-full">
          <Zap className="w-3.5 h-3.5" />
          Powered by GPT-4o Structured Outputs
        </div>
        <h1 className="text-4xl md:text-5xl font-bold text-white tracking-tight">
          Document AI{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-pink-400">
            Extraction
          </span>
        </h1>
        <p className="text-slate-400 text-lg max-w-2xl mx-auto">
          Upload any business document and receive structured, machine-readable data in seconds.
        </p>
      </div>

      {/* Upload section */}
      <section>
        <h2 className="text-sm font-semibold uppercase tracking-widest text-slate-500 mb-4">
          Upload Document
        </h2>
        <UploadDropzone />
      </section>

      {/* Feature grid */}
      <section>
        <h2 className="text-sm font-semibold uppercase tracking-widest text-slate-500 mb-6">
          How It Works
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {features.map((f) => (
            <div
              key={f.title}
              className="rounded-xl border border-slate-700 bg-slate-800/40 p-5 space-y-3 hover:border-violet-500/40 hover:bg-slate-800/60 transition-all"
            >
              <div className="w-9 h-9 rounded-lg bg-violet-500/10 flex items-center justify-center">
                {f.icon}
              </div>
              <h3 className="text-white font-semibold text-sm">{f.title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed">{f.description}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
