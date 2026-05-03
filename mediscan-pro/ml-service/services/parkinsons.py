import pickle
import pandas as pd
import os
import math

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
MODELS_DIR = os.path.join(BASE_DIR, 'models')

with open(os.path.join(MODELS_DIR, 'parkinsons_model.pkl'), 'rb') as f:
    model = pickle.load(f)

with open(os.path.join(MODELS_DIR, 'parkinsons_scaler.pkl'), 'rb') as f:
    scaler = pickle.load(f)

with open(os.path.join(MODELS_DIR, 'parkinsons_feature_names.pkl'), 'rb') as f:
    feature_names = pickle.load(f)

def get_risk_level(prob):
    if prob < 0.35:
        return "Low"
    elif prob <= 0.65:
        return "Medium"
    else:
        return "High"

def predict_parkinsons(input_data):
    data_dict = input_data.model_dump(by_alias=True)
    df = pd.DataFrame([data_dict])
    df = df[feature_names]
    scaled_data = scaler.transform(df)
    
    prediction = int(model.predict(scaled_data)[0])
    
    if hasattr(model, "predict_proba"):
        probability = float(model.predict_proba(scaled_data)[0][1])
    else:
        if hasattr(model, "decision_function"):
            decision = model.decision_function(scaled_data)[0]
            probability = 1 / (1 + math.exp(-decision))
        else:
            probability = float(prediction)
            
    risk_level = get_risk_level(probability)
    confidence_score = float(abs(probability - 0.5) * 2) if hasattr(model, "predict_proba") or hasattr(model, "decision_function") else 1.0
    
    return {
        "prediction": prediction,
        "probability": probability,
        "risk_level": risk_level,
        "confidence_score": confidence_score
    }
