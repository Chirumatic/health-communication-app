from pydantic import BaseModel

class SpeechRequest(BaseModel):
    text: str

class TherapyRequest(BaseModel):
    message: str
