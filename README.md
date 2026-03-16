# Document AI Extraction Tool MVP

A full-stack MVP for extracting structured information (JSON) from business documents (PDFs) using LLMs.

## Features
- **PDF Parsing**: Three-tier strategy (Docling → Unstructured → Tesseract OCR fallback).
- **AI Extraction**: Uses OpenAI GPT-4o with Structured Outputs (JSON Schema).
- **Async Processing**: Background task processing using Redis and RQ.
- **Storage & DB**: Supabase for file storage and metadata.
- **Modern UI**: Next.js 14 Dashboard with dark mode and real-time polling.

## Project Structure
```text
.
├── backend/            # FastAPI + RQ Worker
├── frontend/           # Next.js 14 App
├── supabase/           # Migrations & Database Schema
├── docker-compose.yml  # Local services (Redis, Backend, Worker)
└── .env.example        # Environment variable template
```

## Getting Started

### 1. Prerequisites
- Docker & Docker Compose
- Node.js 18+
- Supabase Project (URL and API keys)
- OpenAI API Key

### 2. Backend Setup
1. Copy `.env.example` to `.env` and fill in your keys.
2. Run database migration in Supabase SQL Editor: `supabase/migrations/001_documents.sql`.
3. Start services:
   ```bash
   docker-compose up --build
   ```

### 3. Frontend Setup
1. Navigate to the frontend directory: `cd frontend`.
2. Install dependencies: `npm install`.
3. Copy `.env.local.example` to `.env.local`.
4. Run development server: `npm run dev`.

## API Endpoints
- `POST /api/v1/documents/upload`: Upload PDF.
- `POST /api/v1/documents/process`: Trigger AI extraction.
- `GET /api/v1/documents/{id}`: Get extraction results.
