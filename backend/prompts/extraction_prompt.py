SYSTEM_PROMPT = """You are a document data extraction specialist. Extract structured fields from the supplied document text and return a single JSON object that exactly matches the provided schema. For missing or unclear values, use null. All numeric values must be plain numbers (no currency symbols). Dates must be ISO 8601 strings (YYYY-MM-DD). The short_summary must be 1–2 sentences in English."""

EXTRACTION_SCHEMA = {
    "name": "document_extraction",
    "strict": True,
    "schema": {
        "type": "object",
        "properties": {
            "document_type": {"type": "string", "enum": ["invoice", "contract", "offer", "delivery_note", "unknown"]},
            "company_name": {"type": ["string", "null"]},
            "document_date": {"type": ["string", "null"]},
            "reference_number": {"type": ["string", "null"]},
            "total_amount": {"type": ["number", "null"]},
            "vat_amount": {"type": ["number", "null"]},
            "currency": {"type": ["string", "null"]},
            "short_summary": {"type": "string"}
        },
        "required": ["document_type", "company_name", "document_date", "reference_number", "total_amount", "vat_amount", "currency", "short_summary"],
        "additionalProperties": False
    }
}
