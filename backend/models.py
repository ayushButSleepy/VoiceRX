from pydantic import BaseModel
from typing import Optional

class ExplainRequest(BaseModel):
    language: str

class ExplainResponse(BaseModel):
    medicine_name: str
    purpose: str
    dosage: str
    duration: str
    warnings: str
    full_explanation: str
    audio_url: str

class HealthResponse(BaseModel):
    status: str
