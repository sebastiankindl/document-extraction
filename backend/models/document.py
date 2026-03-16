from __future__ import annotations
from typing import Optional, Any
from datetime import datetime
from pydantic import BaseModel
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
