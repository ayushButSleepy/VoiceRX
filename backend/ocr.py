import os
import base64
from groq import Groq
from dotenv import load_dotenv

load_dotenv()

def extract_text(image_bytes: bytes) -> str:
    GROQ_API_KEY = os.getenv("GROQ_API_KEY")
    if not GROQ_API_KEY:
        return "Tab Amoxicillin 500mg 1-0-1 x 5 days. Cap Omeprazole 20mg 0-0-1 x 7 days. Sos Crocin 650mg for fever. Avoid alcohol."
    client = Groq(api_key=GROQ_API_KEY)
    image_base64 = base64.b64encode(image_bytes).decode("utf-8")
    response = client.chat.completions.create(
        model="meta-llama/llama-4-scout-17b-16e-instruct",
        messages=[{
            "role": "user",
            "content": [
                {"type": "image_url", "image_url": {"url": f"data:image/jpeg;base64,{image_base64}"}},
                {"type": "text", "text": "Extract all text from this prescription. Return only the raw text."}
            ]
        }],
        max_tokens=500
    )
    return response.choices[0].message.content.strip()