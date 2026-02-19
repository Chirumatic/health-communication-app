from fastapi import APIRouter

router = APIRouter()

@router.get("/")
def medical_home():
    return {"message": "Medical service active"}
