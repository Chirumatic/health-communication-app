from fastapi import APIRouter
from app.models.request_models import TherapyRequest
from app.models.response_models import TherapyResponse
from app.services.therapy_service import get_therapy_response

router = APIRouter()

@router.post("/respond", response_model=TherapyResponse)
def therapy_respond(request: TherapyRequest):
    response = get_therapy_response(request.message)
    return TherapyResponse(response=response)
