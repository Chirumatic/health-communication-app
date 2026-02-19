from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

# Import routers from your routes folder
from app.api.routes.medical import router as medical_router
from app.api.routes.therapy import router as therapy_router
from app.api.routes.speech import router as speech_router

app = FastAPI(title="Health Communication API")

# Allow frontend requests
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Later restrict to frontend URL
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routers
app.include_router(medical_router, prefix="/api/medical", tags=["Medical"])
app.include_router(therapy_router, prefix="/api/therapy", tags=["Therapy"])
app.include_router(speech_router, prefix="/api/speech", tags=["Speech"])

@app.get("/")
def root():
    return {"message": "Health Communication API Running"}
