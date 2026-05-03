from pydantic import BaseModel, Field

class DiabetesInput(BaseModel):
    pregnancies: float = Field(..., alias="Pregnancies", description="pregnancies")
    glucose: float = Field(..., alias="Glucose", description="glucose")
    blood_pressure: float = Field(..., alias="BloodPressure", description="blood_pressure")
    skin_thickness: float = Field(..., alias="SkinThickness", description="skin_thickness")
    insulin: float = Field(..., alias="Insulin", description="insulin")
    bmi: float = Field(..., alias="BMI", description="bmi")
    diabetes_pedigree_function: float = Field(..., alias="DiabetesPedigreeFunction", description="diabetes_pedigree_function")
    age: float = Field(..., alias="Age", description="age")

    class Config:
        populate_by_name = True
