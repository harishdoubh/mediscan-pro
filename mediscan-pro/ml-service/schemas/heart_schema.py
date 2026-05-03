from pydantic import BaseModel, Field

class HeartDiseaseInput(BaseModel):
    age: float = Field(..., alias="age")
    sex: float = Field(..., alias="sex")
    cp: float = Field(..., alias="cp")
    trestbps: float = Field(..., alias="trestbps")
    chol: float = Field(..., alias="chol")
    fbs: float = Field(..., alias="fbs")
    restecg: float = Field(..., alias="restecg")
    thalach: float = Field(..., alias="thalach")
    exang: float = Field(..., alias="exang")
    oldpeak: float = Field(..., alias="oldpeak")
    slope: float = Field(..., alias="slope")
    ca: float = Field(..., alias="ca")
    thal: float = Field(..., alias="thal")

    class Config:
        populate_by_name = True
