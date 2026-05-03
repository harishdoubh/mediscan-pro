from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

from schemas.diabetes_schema import DiabetesInput
from schemas.heart_schema import HeartDiseaseInput
from schemas.parkinsons_schema import ParkinsonsInput

from services.diabetes import predict_diabetes
from services.heart_disease import predict_heart_disease
from services.parkinsons import predict_parkinsons

app = FastAPI(title="Mediscan Pro ML Service", version="1.0")

# CORS configuration for Node.js backend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5000", "http://localhost:3000", "http://localhost:5173", "*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class PredictionResponse(BaseModel):
    prediction: int
    probability: float
    risk_level: str
    confidence_score: float

@app.get("/health")
def health_check():
    return {"status": "healthy"}

@app.get("/model-info")
def model_info():
    return {
        "diabetes": {"model": "XGBoost", "accuracy": 75.97},
        "heart_disease": {"model": "SVM", "accuracy": 88.52},
        "parkinsons": {"model": "SVM", "accuracy": 96.67}
    }

@app.post("/predict/diabetes", response_model=PredictionResponse)
def predict_diabetes_endpoint(input_data: DiabetesInput):
    try:
        result = predict_diabetes(input_data)
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/predict/heart-disease", response_model=PredictionResponse)
def predict_heart_endpoint(input_data: HeartDiseaseInput):
    try:
        result = predict_heart_disease(input_data)
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/predict/parkinsons", response_model=PredictionResponse)
def predict_parkinsons_endpoint(input_data: ParkinsonsInput):
    try:
        result = predict_parkinsons(input_data)
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
