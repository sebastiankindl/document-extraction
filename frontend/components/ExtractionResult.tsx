"use client";

import { useState } from "react";
import type { ExtractionResult } from "@/lib/api";
import FieldsTable from "./FieldsTable";
import JsonViewer from "./JsonViewer";

interface ExtractionResultProps {
  data: ExtractionResult;
}

type Tab = "table" | "json";

export default function ExtractionResultView({ data }: ExtractionResultProps) {
  const [tab, setTab] = useState<Tab>("table");

  return (
    <div className="rounded-2xl border border-slate-700 bg-slate-800/60 overflow-hidden">
      {/* Tab bar */}
      <div className="flex border-b border-slate-700">
        {(["table", "json"] as Tab[]).map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`
              flex-1 py-3 text-sm font-medium transition-colors
              ${tab === t
                ? "text-violet-400 border-b-2 border-violet-500 bg-slate-700/40"
                : "text-slate-400 hover:text-white hover:bg-slate-700/20"
              }
            `}
          >
            {t === "table" ? "📋 Fields Table" : "{ } JSON Viewer"}
          </button>
        ))}
      </div>

      <div className="p-6">
        {tab === "table" ? (
          <FieldsTable data={data} />
        ) : (
          <JsonViewer data={data} />
        )}
      </div>
    </div>
  );
}
