import os
import json
from dotenv import load_dotenv
load_dotenv()

def explain_prescription(extracted_text: str, language: str) -> dict:
    from groq import Groq
    LANGUAGE_NAMES = {"en": "English", "hi": "Hindi", "mr": "Marathi", "te": "Telugu", "ta": "Tamil"}
    language_name = LANGUAGE_NAMES.get(language, "English")
    client = Groq(api_key=os.environ["GROQ_API_KEY"])
    prompt = f"""You are VoiceRx. Respond in {language_name}.

This prescription contains multiple medicines. Explain ALL of them.

Return ONLY a valid JSON object with exactly these keys:
{{
  "medicine_name": "list all medicine names separated by commas",
  "purpose": "explain what each medicine treats, one sentence per medicine",
  "dosage": "explain dosage for each medicine clearly, one per line",
  "duration": "duration for each medicine",
  "warnings": "key warnings for all medicines combined",
  "full_explanation": "a warm friendly paragraph explaining ALL medicines together in simple words a patient can understand, covering what each one does and how to take it"
}}

No markdown. No extra text. Just the raw JSON object.

Prescription text:
{extracted_text}"""

    response = client.chat.completions.create(
        model="llama-3.3-70b-versatile",
        messages=[{"role": "user", "content": prompt}],
        temperature=0.3,
        max_tokens=1000
    )
    raw = response.choices[0].message.content.strip()
    if "```" in raw:
        raw = raw.split("```")[1]
        if raw.startswith("json"):
            raw = raw[4:]
    # Fix invalid control characters
    raw = raw.strip().replace('\n', ' ').replace('\r', ' ').replace('\t', ' ')
    return json.loads(raw)