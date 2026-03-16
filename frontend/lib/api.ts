const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api/v1";

export interface UploadResponse {
  document_id: string;
  file_name: string;
  status: string;
}

export interface ProcessResponse {
  document_id: string;
  job_id: string;
  status: string;
}

export interface ExtractionResult {
  document_type: string;
  company_name: string | null;
  document_date: string | null;
  reference_number: string | null;
  total_amount: number | null;
  vat_amount: number | null;
  currency: string | null;
  short_summary: string;
}

export interface Document {
  id: string;
  file_name: string;
  file_url: string;
  status: "pending" | "processing" | "completed" | "failed";
  extracted_json: ExtractionResult | null;
  error_message: string | null;
  created_at: string;
  updated_at: string;
}

export async function uploadDocument(file: File): Promise<UploadResponse> {
  const form = new FormData();
  form.append("file", file);

  const res = await fetch(`${API_BASE}/documents/upload`, {
    method: "POST",
    body: form,
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({ detail: res.statusText }));
    throw new Error(err.detail ?? "Upload failed");
  }
  return res.json();
}

export async function processDocument(documentId: string): Promise<ProcessResponse> {
  const res = await fetch(`${API_BASE}/documents/process`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ document_id: documentId }),
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({ detail: res.statusText }));
    throw new Error(err.detail ?? "Failed to start processing");
  }
  return res.json();
}

export async function getDocument(documentId: string): Promise<Document> {
  const res = await fetch(`${API_BASE}/documents/${documentId}`);

  if (!res.ok) {
    const err = await res.json().catch(() => ({ detail: res.statusText }));
    throw new Error(err.detail ?? "Failed to fetch document");
  }
  return res.json();
}
