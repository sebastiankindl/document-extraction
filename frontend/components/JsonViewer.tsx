"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

interface JsonViewerProps {
  data: object;
}

export default function JsonViewer({ data }: JsonViewerProps) {
  const [copied, setCopied] = useState(false);

  const json = JSON.stringify(data, null, 2);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(json);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="relative">
      <button
        onClick={handleCopy}
        className="absolute top-3 right-3 flex items-center gap-1.5 text-xs text-slate-400 hover:text-white bg-slate-700 hover:bg-slate-600 px-3 py-1.5 rounded-lg transition-colors z-10"
        title="Copy JSON"
      >
        {copied ? (
          <>
            <Check className="w-3.5 h-3.5 text-emerald-400" />
            <span className="text-emerald-400">Copied!</span>
          </>
        ) : (
          <>
            <Copy className="w-3.5 h-3.5" />
            Copy
          </>
        )}
      </button>

      <pre className="overflow-x-auto rounded-xl bg-slate-900 border border-slate-700 p-5 text-sm leading-relaxed font-mono">
        {json.split("\n").map((line, i) => (
          <div key={i} className={colorizeLine(line)}>
            {line}
          </div>
        ))}
      </pre>
    </div>
  );
}

/** Apply basic syntax highlighting via Tailwind classes */
function colorizeLine(line: string): string {
  const trimmed = line.trim();
  if (trimmed.startsWith('"') && trimmed.includes('":')) return "text-violet-300"; // key
  if (trimmed === "null" || trimmed === "null,") return "text-slate-500"; // null
  if (trimmed.startsWith('"') && !trimmed.includes('":')) return "text-emerald-300"; // string value
  if (/^-?\d/.test(trimmed)) return "text-amber-300"; // number
  return "text-slate-200"; // default
}
