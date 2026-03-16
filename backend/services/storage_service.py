from supabase import Client

def upload_pdf(client: Client, file_bytes: bytes, original_filename: str, document_id: str) -> str:
    path = f"{document_id}/{original_filename.replace(' ', '_')}"
    client.storage.from_("documents").upload(
        path=path,
        file=file_bytes,
        file_options={"content-type": "application/pdf"}
    )
    return client.storage.from_("documents").get_public_url(path)

def download_pdf(client: Client, file_url: str) -> bytes:
    # Extract path from URL or re-derive it. 
    # Simplified for the MVP: we can re-derive if we assume the structure.
    # Actually, the quickest is often a direct download.
    path_start = file_url.find("/documents/") + len("/documents/")
    path = file_url[path_start:].split("?")[0]
    return client.storage.from_("documents").download(path)
