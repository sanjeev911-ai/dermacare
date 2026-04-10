from fastapi import APIRouter, UploadFile, File, Form, Depends
from pydantic import BaseModel
from typing import List, Optional
import time

router = APIRouter()

class AnalysisResponse(BaseModel):
    skin_score: int
    identified_issues: List[str]
    morning_routine: List[str]
    night_routine: List[str]
    lifestyle_tips: List[str]

@router.post("/analyze", response_model=AnalysisResponse)
def analyze_skin(
    age: int = Form(...),
    gender: str = Form(...),
    skin_type: str = Form(...),
    concerns: str = Form(...), # comma separated
    sleep_hours: float = Form(...),
    water_intake: float = Form(...),
    diet_type: str = Form(...),
    image: UploadFile = File(...)
):
    # Mock processing delay
    time.sleep(2)
    
    # Mock Logic: In reality we would pass image to a HuggingFace Model or PyTorch model
    issues = [c.strip() for c in concerns.split(",")] if concerns else []
    
    # Basic fake scoring
    base_score = 80
    if "Acne" in issues: base_score -= 10
    if sleep_hours < 7: base_score -= 5
    if water_intake < 2: base_score -= 5
    
    score = max(0, min(100, base_score))
    
    # Fake Recommendations
    morning = ["Gentle Cleanser", "Vitamin C Serum", f"Moisturizer for {skin_type} skin", "SPF 50 Sunscreen"]
    night = ["Double Cleanse", "Salicylic Acid (if Acne present) / Retinol (if Wrinkles present)", "Rich Night Cream"]
    
    tips = []
    if sleep_hours < 7: tips.append("Try to get at least 7-8 hours of sleep for optimal skin repair.")
    if water_intake < 2: tips.append("Increase your water intake to at least 2.5L daily for better hydration.")
    
    return AnalysisResponse(
        skin_score=int(score),
        identified_issues=issues + ["Mild Texture (Detected via Image)"],
        morning_routine=morning,
        night_routine=night,
        lifestyle_tips=tips
    )
