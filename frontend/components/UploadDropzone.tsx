"use client";

import { useCallback, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { UploadCloud, FileText, AlertCircle } from "lucide-react";
import { uploadDocument, processDocument } from "@/lib/api";

type DropzoneState = "idle" | "dragging" | "uploading" | "error";

export default function UploadDropzone() {
  const [state, setState] = useState<DropzoneState>("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [progress, setProgress] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  const handleFile = useCallback(
    async (file: File) => {
      if (!file.name.toLowerCase().endsWith(".pdf")) {
        setErrorMsg("Only PDF files are supported.");
        setState("error");
        return;
      }

      setState("uploading");
      setProgress("Uploading document…");
      setErrorMsg("");

      try {
        const uploaded = await uploadDocument(file);
        setProgress("Starting extraction pipeline…");
        await processDocument(uploaded.document_id);
        router.push(`/dashboard/${uploaded.document_id}`);
      } catch (err: unknown) {
        const msg = err instanceof Error ? err.message : "Unexpected error";
        setErrorMsg(msg);
        setState("error");
      }
    },
    [router]
  );

  const onDrop = useCallback(
    (e: React.DragEvent<HTMLDivElement>) => {
      e.preventDefault();
      setState("idle");
      const file = e.dataTransfer.files[0];
      if (file) handleFile(file);
    },
    [handleFile]
  );

  const onInputChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (file) handleFile(file);
    },
    [handleFile]
  );

  const isUploading = state === "uploading";

  return (
    <div
      onDragOver={(e) => {
        e.preventDefault();
        if (!isUploading) setState("dragging");
      }}
      onDragLeave={() => {
        if (!isUploading) setState("idle");
      }}
      onDrop={onDrop}
      onClick={() => !isUploading && inputRef.current?.click()}
      className={`
        relative flex flex-col items-center justify-center gap-4
        rounded-2xl border-2 border-dashed px-8 py-16
        transition-all duration-200 cursor-pointer select-none
        ${state === "dragging" ? "border-violet-400 bg-violet-500/10 scale-[1.01]" : ""}
        ${state === "idle" ? "border-slate-600 bg-slate-800/40 hover:border-violet-500 hover:bg-violet-500/5" : ""}
        ${state === "error" ? "border-red-500 bg-red-500/5" : ""}
        ${isUploading ? "border-violet-500 bg-violet-500/10 cursor-not-allowed" : ""}
      `}
    >
      <input
        ref={inputRef}
        type="file"
        accept=".pdf,application/pdf"
        className="hidden"
        onChange={onInputChange}
        disabled={isUploading}
        id="pdf-upload-input"
      />

      {isUploading ? (
        <>
          <div className="relative">
            <div className="w-16 h-16 rounded-full border-4 border-violet-500/30 border-t-violet-500 animate-spin" />
          </div>
          <p className="text-violet-300 font-medium">{progress}</p>
          <p className="text-slate-500 text-sm">This may take a moment…</p>
        </>
      ) : state === "error" ? (
        <>
          <div className="w-16 h-16 rounded-full bg-red-500/20 flex items-center justify-center">
            <AlertCircle className="w-8 h-8 text-red-400" />
          </div>
          <p className="text-red-400 font-medium text-center">{errorMsg}</p>
          <p className="text-slate-400 text-sm">Click to try again</p>
        </>
      ) : (
        <>
          <div className="w-16 h-16 rounded-full bg-violet-500/20 flex items-center justify-center group-hover:scale-110 transition-transform">
            <UploadCloud className="w-8 h-8 text-violet-400" />
          </div>
          <div className="text-center">
            <p className="text-white font-semibold text-lg">
              Drop your PDF here
            </p>
            <p className="text-slate-400 mt-1">
              or{" "}
              <span className="text-violet-400 underline underline-offset-2">
                browse files
              </span>
            </p>
          </div>
          <div className="flex items-center gap-2 text-slate-500 text-xs mt-2">
            <FileText className="w-4 h-4" />
            <span>PDF · max 50 MB · Invoices, Contracts, Offers, Delivery Notes</span>
          </div>
        </>
      )}
    </div>
  );
}
