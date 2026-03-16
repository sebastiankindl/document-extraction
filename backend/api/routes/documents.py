from __future__ import annotations
import uuid
import logging
from typing import Annotated, Optional, Any
from datetime import datetime
from fastapi import APIRouter, File, HTTPException, UploadFile, status
from pydantic import BaseModel

from backend.core.config import settings
from backend.services.storage_service import upload_pdf
from backend.services.supabase_client import get_service_client
from backend.workers.queue import document_queue
from backend.workers.document_worker import process_document
from enum import Enum

class DocumentStatus(str, Enum):
    pending = "pending"
    processing = "processing"
    completed = "completed"
    failed = "failed"

class DocumentUploadResponse(BaseModel):
    document_id: str
    file_name: str
    status: DocumentStatus

class DocumentProcessRequest(BaseModel):
    document_id: str

class DocumentProcessResponse(BaseModel):
    document_id: str
    job_id: str
    status: DocumentStatus

class DocumentResponse(BaseModel):
    id: str
    file_name: str
    file_url: str
    status: DocumentStatus
    extracted_json: Optional[dict[str, Any]] = None
    error_message: Optional[str] = None
    created_at: datetime
    updated_at: datetime

logger = logging.getLogger(__name__)
router = APIRouter(prefix="/documents", tags=["documents"])
MAX_FILE_SIZE_BYTES = settings.max_file_size_mb * 1024 * 1024

@router.post("/upload", response_model=DocumentUploadResponse, status_code=status.HTTP_201_CREATED)
async def upload_document(file: Annotated[UploadFile, File()]) -> DocumentUploadResponse:
    if file.content_type not in ("application/pdf", "application/octet-stream"):
        if not (file.filename or "").lower().endswith(".pdf"):
            raise HTTPException(status_code=415, detail="Only PDF files are supported.")
    pdf_bytes = await file.read()
    if len(pdf_bytes) > MAX_FILE_SIZE_BYTES:
        raise HTTPException(status_code=413, detail=f"File exceeds limit of {settings.max_file_size_mb}MB")
    
    document_id = str(uuid.uuid4())
    supabase = get_service_client()
    try:
        file_url = upload_pdf(supabase, pdf_bytes, file.filename or "doc.pdf", document_id)
        supabase.table("documents").insert({
            "id": document_id,
            "file_name": file.filename or "doc.pdf",
            "file_url": file_url,
            "status": DocumentStatus.pending.value
        }).execute()
    except Exception as e:
        logger.exception("Upload failed: %s", e)
        raise HTTPException(status_code=502, detail=str(e))
    return DocumentUploadResponse(document_id=document_id, file_name=file.filename or "doc.pdf", status=DocumentStatus.pending)

@router.post("/process", response_model=DocumentProcessResponse)
async def trigger_processing(body: DocumentProcessRequest) -> DocumentProcessResponse:
    supabase = get_service_client()
    job = document_queue.enqueue(process_document, body.document_id, job_timeout=600)
    return DocumentProcessResponse(document_id=body.document_id, job_id=job.id, status=DocumentStatus.processing)

@router.get("/{document_id}", response_model=DocumentResponse)
async def get_document(document_id: str) -> DocumentResponse:
    supabase = get_service_client()
    res = supabase.table("documents").select("*").eq("id", document_id).maybe_single().execute()
    if not res.data:
        raise HTTPException(status_code=404, detail="Not found")
    return DocumentResponse(**res.data)
