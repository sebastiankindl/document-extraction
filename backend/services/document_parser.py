import logging
import tempfile
from pathlib import Path

logger = logging.getLogger(__name__)

def parse_pdf(pdf_bytes: bytes) -> str:
    logger.info("Starting PDF parsing (size: %d bytes)", len(pdf_bytes))
    
    # Try Docling
    text = _try_docling(pdf_bytes)
    if text and len(text.strip()) > 50:
        return text

    # Fallback to Unstructured
    text = _try_unstructured(pdf_bytes)
    if text and len(text.strip()) > 50:
        return text

    # Final fallback: Tesseract OCR
    return _try_tesseract_ocr(pdf_bytes)

def _try_docling(pdf_bytes: bytes) -> str:
    try:
        from docling.document_converter import DocumentConverter
        with tempfile.NamedTemporaryFile(suffix=".pdf", delete=False) as f:
            f.write(pdf_bytes)
            tmp_path = Path(f.name)
        converter = DocumentConverter()
        result = converter.convert(str(tmp_path))
        tmp_path.unlink(missing_ok=True)
        return result.document.export_to_markdown()
    except Exception as e:
        logger.warning("Docling failed: %s", e)
        return ""

def _try_unstructured(pdf_bytes: bytes) -> str:
    try:
        from unstructured.partition.pdf import partition_pdf
        with tempfile.NamedTemporaryFile(suffix=".pdf", delete=False) as f:
            f.write(pdf_bytes)
            tmp_path = Path(f.name)
        elements = partition_pdf(filename=str(tmp_path), strategy="hi_res")
        tmp_path.unlink(missing_ok=True)
        return "\n".join(str(el) for el in elements)
    except Exception as e:
        logger.warning("Unstructured failed: %s", e)
        return ""

def _try_tesseract_ocr(pdf_bytes: bytes) -> str:
    try:
        import pytesseract
        from pdf2image import convert_from_bytes
        images = convert_from_bytes(pdf_bytes)
        pages = [pytesseract.image_to_string(img, lang="eng+deu") for img in images]
        return "\n\n".join(pages)
    except Exception as e:
        logger.error("OCR failed: %s", e)
        return ""
