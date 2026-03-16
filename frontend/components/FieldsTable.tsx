"use client";

import type { ExtractionResult } from "@/lib/api";
import {
  Building2,
  Calendar,
  CreditCard,
  DollarSign,
  FileType2,
  Hash,
  Percent,
  Sparkles,
} from "lucide-react";

interface FieldsTableProps {
  data: ExtractionResult;
}

type FieldDef = {
  key: keyof ExtractionResult;
  label: string;
  icon: React.ReactNode;
  format?: (v: unknown) => string;
};

const FIELDS: FieldDef[] = [
  {
    key: "document_type",
    label: "Document Type",
    icon: <FileType2 className="w-4 h-4" />,
    format: (v) =>
      String(v)
        .replace(/_/g, " ")
        .replace(/\b\w/g, (c) => c.toUpperCase()),
  },
  { key: "company_name", label: "Company Name", icon: <Building2 className="w-4 h-4" /> },
  { key: "document_date", label: "Document Date", icon: <Calendar className="w-4 h-4" /> },
  {
    key: "reference_number",
    label: "Reference Number",
    icon: <Hash className="w-4 h-4" />,
  },
  {
    key: "total_amount",
    label: "Total Amount",
    icon: <DollarSign className="w-4 h-4" />,
    format: (v) => (v != null ? Number(v).toLocaleString("en-US", { minimumFractionDigits: 2 }) : "—"),
  },
  {
    key: "vat_amount",
    label: "VAT Amount",
    icon: <Percent className="w-4 h-4" />,
    format: (v) => (v != null ? Number(v).toLocaleString("en-US", { minimumFractionDigits: 2 }) : "—"),
  },
  { key: "currency", label: "Currency", icon: <CreditCard className="w-4 h-4" /> },
  { key: "short_summary", label: "Summary", icon: <Sparkles className="w-4 h-4" /> },
];

const docTypeBadgeColor: Record<string, string> = {
  invoice: "bg-blue-500/20 text-blue-300 border-blue-500/30",
  contract: "bg-purple-500/20 text-purple-300 border-purple-500/30",
  offer: "bg-amber-500/20 text-amber-300 border-amber-500/30",
  delivery_note: "bg-emerald-500/20 text-emerald-300 border-emerald-500/30",
  unknown: "bg-slate-500/20 text-slate-300 border-slate-500/30",
};

function renderValue(field: FieldDef, data: ExtractionResult): React.ReactNode {
  const raw = data[field.key];

  if (raw == null || raw === "") {
    return <span className="text-slate-500 italic text-sm">Not found</span>;
  }

  const formatted = field.format ? field.format(raw) : String(raw);

  if (field.key === "document_type") {
    const colorClass =
      docTypeBadgeColor[String(raw).toLowerCase()] ?? docTypeBadgeColor.unknown;
    return (
      <span className={`inline-block text-xs font-semibold px-3 py-1 rounded-full border ${colorClass}`}>
        {formatted}
      </span>
    );
  }

  if (field.key === "short_summary") {
    return (
      <p className="text-slate-300 text-sm leading-relaxed max-w-xl">{formatted}</p>
    );
  }

  return <span className="text-white font-medium">{formatted}</span>;
}

export default function FieldsTable({ data }: FieldsTableProps) {
  return (
    <div className="overflow-hidden rounded-xl border border-slate-700">
      <table className="w-full text-sm">
        <thead>
          <tr className="bg-slate-700/50">
            <th className="text-left px-5 py-3 text-slate-400 font-medium w-48">Field</th>
            <th className="text-left px-5 py-3 text-slate-400 font-medium">Value</th>
          </tr>
        </thead>
        <tbody>
          {FIELDS.map((field, idx) => (
            <tr
              key={field.key}
              className={`border-t border-slate-700/60 transition-colors hover:bg-slate-700/20 ${
                idx % 2 === 0 ? "bg-transparent" : "bg-slate-700/10"
              }`}
            >
              <td className="px-5 py-4">
                <div className="flex items-center gap-2 text-slate-400">
                  <span className="text-violet-400">{field.icon}</span>
                  {field.label}
                </div>
              </td>
              <td className="px-5 py-4">{renderValue(field, data)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
