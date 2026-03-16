import logging
import sentry_sdk
from backend.services.document_parser import parse_pdf
from backend.services.openai_extractor import extract_document_data
from backend.services.storage_service import download_pdf
from backend.services.supabase_client import get_service_client

logger = logging.getLogger(__name__)

def process_document(document_id: str):
    supabase = get_service_client()
    doc = supabase.table("documents").select("*").eq("id", document_id).single().execute().data
    
    supabase.table("documents").update({"status": "processing"}).eq("id", document_id).execute()
    
    try:
        pdf_bytes = download_pdf(supabase, doc["file_url"])
        text = parse_pdf(pdf_bytes)
        extracted = extract_document_data(text)
        
        supabase.table("documents").update({
            "status": "completed",
            "extracted_json": extracted,
            "error_message": None
        }).eq("id", document_id).execute()
        
    except Exception as e:
        logger.exception("Processing failed: %s", e)
        sentry_sdk.capture_exception(e)
        supabase.table("documents").update({
            "status": "failed",
            "error_message": str(e)
        }).eq("id", document_id).execute()
        raise
