import time
import os
from fastapi import FastAPI, UploadFile, File, Form, Depends, HTTPException
from fastapi.responses import FileResponse
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session

from config import AUDIO_DIR, SUPPORTED_LANGUAGES
from database import get_db, RequestLog
from models import ExplainResponse, HealthResponse
from ocr import extract_text
from explainer import explain_prescription
from tts import generate_audio

app = FastAPI(title="VoiceRx API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/health", response_model=HealthResponse)
def health_check():
    return HealthResponse(status="ok")

@app.post("/explain", response_model=ExplainResponse)
async def explain(
    language: str = Form(...),
    file: UploadFile = File(...),
    db: Session = Depends(get_db)
):
    try:
        start_time = time.time()
        
        if language not in SUPPORTED_LANGUAGES:
            raise HTTPException(status_code=400, detail="Unsupported language")
            
        image_bytes = await file.read()
        
        # 1. OCR
        extracted_text = extract_text(image_bytes)
        if not extracted_text:
            raise HTTPException(status_code=400, detail="Could not extract text from the image.")
            
        # 2. LLM Explanation
        explanation_dict = explain_prescription(extracted_text, language)
        
        # 3. TTS
        audio_filename = generate_audio(explanation_dict.get("full_explanation", ""), language)
        
        end_time = time.time()
        processing_time_ms = (end_time - start_time) * 1000
        
        # Log to DB
        log_entry = RequestLog(
            timestamp=start_time,
            language=language,
            extracted_text=extracted_text,
            explanation=explanation_dict.get("full_explanation", ""),
            audio_filename=audio_filename,
            processing_time_ms=processing_time_ms
        )
        db.add(log_entry)
        db.commit()
        
        audio_url = f"/audio/{audio_filename}"
        
        return ExplainResponse(
            medicine_name=explanation_dict.get("medicine_name", ""),
            purpose=explanation_dict.get("purpose", ""),
            dosage=explanation_dict.get("dosage", ""),
            duration=explanation_dict.get("duration", ""),
            warnings=explanation_dict.get("warnings", ""),
            full_explanation=explanation_dict.get("full_explanation", ""),
            audio_url=audio_url
        )
    except Exception as e:
        import traceback
        traceback.print_exc()
        from fastapi.responses import JSONResponse
        return JSONResponse(status_code=500, content={"detail": str(e)})

@app.get("/audio/{filename}")
def get_audio(filename: str):
    file_path = os.path.join(AUDIO_DIR, filename)
    if os.path.exists(file_path):
        return FileResponse(file_path, media_type="audio/mpeg")
    raise HTTPException(status_code=404, detail="Audio file not found")
