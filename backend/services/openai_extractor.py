import openai
from backend.core.config import settings
from backend.models.document import DocumentResponse # reusing schema or similar
from backend.prompts.extraction_prompt import SYSTEM_PROMPT, EXTRACTION_SCHEMA

def extract_document_data(text: str) -> Any:
    client = openai.OpenAI(api_key=settings.openai_api_key)
    completion = client.chat.completions.create(
        model="gpt-4o",
        messages=[
            {"role": "system", "content": SYSTEM_PROMPT},
            {"role": "user", "content": text},
        ],
        response_format={"type": "json_schema", "json_schema": EXTRACTION_SCHEMA},
    )
    import json
    return json.loads(completion.choices[0].message.content)
