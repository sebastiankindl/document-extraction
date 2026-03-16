"use client";

import { useEffect, useRef, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, FileText } from "lucide-react";
import { getDocument, type Document } from "@/lib/api";
import ProcessingStatus from "@/components/ProcessingStatus";
import ExtractionResultView from "@/components/ExtractionResult";

const POLL_INTERVAL_MS = 2500;
const TERMINAL_STATUSES = new Set(["completed", "failed"]);

export default function DocumentPage() {
  const { id } = useParams<{ id: string }>();
  const [doc, setDoc] = useState<Document | null>(null);
  const [error, setError] = useState<string | null>(null);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    let active = true;

    async function fetchDoc() {
      try {
        const data = await getDocument(id);
        if (!active) return;
        setDoc(data);

        if (TERMINAL_STATUSES.has(data.status)) {
          if (intervalRef.current) clearInterval(intervalRef.current);
        }
      } catch (err) {
        if (!active) return;
        setError(err instanceof Error ? err.message : "Failed to load document.");
        if (intervalRef.current) clearInterval(intervalRef.current);
      }
    }

    fetchDoc();
    intervalRef.current = setInterval(fetchDoc, POLL_INTERVAL_MS);

    return () => {
      active = false;
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [id]);

  return (
    <div className="space-y-8 max-w-4xl">
      {/* Breadcrumb */}
      <Link
        href="/dashboard"
        className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-white transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Dashboard
      </Link>

      {/* Header */}
      <div className="space-y-1">
        <h1 className="text-2xl font-bold text-white flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-violet-500/20 flex items-center justify-center">
            <FileText className="w-5 h-5 text-violet-400" />
          </div>
          {doc?.file_name ?? "Processing Document"}
        </h1>
        <p className="text-slate-500 text-sm font-mono">{id}</p>
      </div>

      {/* Error */}
      {error && (
        <div className="rounded-xl border border-red-500/30 bg-red-500/10 px-5 py-4 text-red-400 text-sm">
          {error}
        </div>
      )}

      {/* Processing status */}
      {doc && (
        <section className="space-y-3">
          <h2 className="text-xs font-semibold uppercase tracking-widest text-slate-500">
            Processing Status
          </h2>
          <ProcessingStatus
            status={doc.status}
            errorMessage={doc.error_message}
          />
        </section>
      )}

      {/* Extraction result */}
      {doc?.status === "completed" && doc.extracted_json && (
        <section className="space-y-3">
          <h2 className="text-xs font-semibold uppercase tracking-widest text-slate-500">
            Extraction Result
          </h2>
          <ExtractionResultView data={doc.extracted_json as never} />
        </section>
      )}

      {/* Skeleton while loading */}
      {!doc && !error && (
        <div className="space-y-4 animate-pulse">
          <div className="h-14 rounded-xl bg-slate-800" />
          <div className="h-96 rounded-2xl bg-slate-800" />
        </div>
      )}
    </div>
  );
}
