import os
import uuid
from gtts import gTTS
from config import AUDIO_DIR

if not os.path.exists(AUDIO_DIR):
    os.makedirs(AUDIO_DIR)

def generate_audio(text: str, lang_code: str) -> str:
    try:
        tts = gTTS(text=text, lang=lang_code)
        filename = f"{uuid.uuid4()}.mp3"
        filepath = os.path.join(AUDIO_DIR, filename)
        tts.save(filepath)
        return filename
    except Exception as e:
        raise e
