from pydantic import BaseModel
from typing import Optional

class SpeechResponse(BaseModel):
    transcript: str
    body_part: Optional[str]

class TherapyResponse(BaseModel):
    response: str
