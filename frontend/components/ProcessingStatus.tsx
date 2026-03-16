"use client";

import { CheckCircle2, Clock, Loader2, XCircle } from "lucide-react";

type Status = "pending" | "processing" | "completed" | "failed";

const config: Record<
  Status,
  { label: string; icon: React.ReactNode; color: string; bg: string; pulse: boolean }
> = {
  pending: {
    label: "Pending",
    icon: <Clock className="w-5 h-5" />,
    color: "text-amber-400",
    bg: "bg-amber-500/10 border-amber-500/30",
    pulse: false,
  },
  processing: {
    label: "Processing…",
    icon: <Loader2 className="w-5 h-5 animate-spin" />,
    color: "text-violet-400",
    bg: "bg-violet-500/10 border-violet-500/30",
    pulse: true,
  },
  completed: {
    label: "Completed",
    icon: <CheckCircle2 className="w-5 h-5" />,
    color: "text-emerald-400",
    bg: "bg-emerald-500/10 border-emerald-500/30",
    pulse: false,
  },
  failed: {
    label: "Failed",
    icon: <XCircle className="w-5 h-5" />,
    color: "text-red-400",
    bg: "bg-red-500/10 border-red-500/30",
    pulse: false,
  },
};

interface ProcessingStatusProps {
  status: Status;
  errorMessage?: string | null;
}

export default function ProcessingStatus({ status, errorMessage }: ProcessingStatusProps) {
  const { label, icon, color, bg, pulse } = config[status] ?? config.pending;

  return (
    <div className={`flex items-center gap-3 rounded-xl border px-5 py-4 ${bg}`}>
      <span className={color}>{icon}</span>
      <div className="flex-1">
        <div className="flex items-center gap-2">
          <span className={`font-semibold ${color}`}>{label}</span>
          {pulse && (
            <span className="flex gap-1">
              {[0, 1, 2].map((i) => (
                <span
                  key={i}
                  className="w-1.5 h-1.5 rounded-full bg-violet-400 animate-bounce"
                  style={{ animationDelay: `${i * 0.15}s` }}
                />
              ))}
            </span>
          )}
        </div>
        {status === "processing" && (
          <p className="text-slate-400 text-sm mt-0.5">
            Parsing document and running AI extraction…
          </p>
        )}
        {status === "failed" && errorMessage && (
          <p className="text-red-400 text-sm mt-0.5">{errorMessage}</p>
        )}
      </div>
    </div>
  );
}
