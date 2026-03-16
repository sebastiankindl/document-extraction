import Link from "next/link";
import { UploadCloud } from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center gap-8">
      <div>
        <h1 className="text-5xl font-bold text-white mb-3">
          Process<span className="text-violet-400">Pilot</span>
        </h1>
        <p className="text-slate-400 text-lg">
          AI-powered document extraction for business workflows.
        </p>
      </div>
      <Link
        href="/dashboard"
        className="inline-flex items-center gap-2 bg-violet-600 hover:bg-violet-500 text-white font-semibold px-6 py-3 rounded-xl transition-colors"
      >
        <UploadCloud className="w-5 h-5" />
        Open Dashboard
      </Link>
    </div>
  );
}
