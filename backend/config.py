import os
from dotenv import load_dotenv

load_dotenv()

GOOGLE_APPLICATION_CREDENTIALS = os.environ.get("GOOGLE_APPLICATION_CREDENTIALS")
GROQ_API_KEY = os.environ.get("GROQ_API_KEY")
DEMO_MODE = os.environ.get("DEMO_MODE", "").lower() == "true"

SUPPORTED_LANGUAGES = {
    "en": "English",
    "hi": "Hindi",
    "mr": "Marathi",
    "te": "Telugu",
    "ta": "Tamil"
}

AUDIO_DIR = "audio_files/"
