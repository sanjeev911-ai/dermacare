from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.api import api_router
from app.db import engine, Base
from app.models.user import User # to bind to Base

# Create tables
Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="DermaAI Backend",
    description="Backend API for AI-powered skincare application",
    version="1.0.0"
)

# Set up CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Allows all origins, update for production
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(api_router, prefix="/api")

@app.get("/")
def read_root():
    return {"message": "Welcome to DermaAI API"}
