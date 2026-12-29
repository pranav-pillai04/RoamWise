from dotenv import load_dotenv
import os
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
load_dotenv()

from app.routes.destinations import router as destinations_router
from app.routes.recommendations import router as recommendations_router
from app.routes.budget import router as budget_router
from app.routes.transport import router as transport_router
from app.routes.experience import router as experience_router
from app.routes.itinerary import router as itinerary_router

app = FastAPI(
    title="RoamWise API",
    description="AI-powered Indian Travel Planner",
    version="1.0.0"
)



app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        os.getenv("FRONTEND_URL", "")
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(destinations_router)
app.include_router(recommendations_router)
app.include_router(budget_router)
app.include_router(transport_router)
app.include_router(experience_router)
app.include_router(itinerary_router)

@app.get("/")
def home():
    return {
        "message": "Welcome to RoamWise API!",
        "status": "Running successfully"
    }


@app.get("/health")
def health():
    return {"status": "healthy"}
