from fastapi import APIRouter
from pydantic import BaseModel

router = APIRouter()

class TranscribeRequest(BaseModel):
    text: str

class TranscribeResponse(BaseModel):
    bodyPart: str

@router.post("/transcribe", response_model=TranscribeResponse)
async def transcribe_speech(request: TranscribeRequest):
    text = request.text.lower()
    # Very basic keyword matching (replace with AI model later)
    body_keywords = {
        "head": ["head", "brain", "hair", "forehead"],
        "chest": ["chest", "heart", "lungs"],
        "arm": ["arm", "elbow", "hand"],
        "leg": ["leg", "knee", "foot"],
        "stomach": ["stomach", "abdomen", "belly"],
        "back": ["back", "spine", "shoulder"],
        "neck": ["neck", "throat"],
        "hand": ["hand", "fingers"],
        "foot": ["foot", "toe"]
    }

    for part, keywords in body_keywords.items():
        if any(k in text for k in keywords):
            return {"bodyPart": part.capitalize()}

    return {"bodyPart": "Unknown"}
