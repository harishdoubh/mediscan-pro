from pydantic import BaseModel, Field

class ParkinsonsInput(BaseModel):
    mdvp_fo: float = Field(..., alias="MDVP:Fo(Hz)")
    mdvp_fhi: float = Field(..., alias="MDVP:Fhi(Hz)")
    mdvp_flo: float = Field(..., alias="MDVP:Flo(Hz)")
    mdvp_jitter_perc: float = Field(..., alias="MDVP:Jitter(%)")
    mdvp_jitter_abs: float = Field(..., alias="MDVP:Jitter(Abs)")
    mdvp_rap: float = Field(..., alias="MDVP:RAP")
    mdvp_ppq: float = Field(..., alias="MDVP:PPQ")
    jitter_ddp: float = Field(..., alias="Jitter:DDP")
    mdvp_shimmer: float = Field(..., alias="MDVP:Shimmer")
    mdvp_shimmer_db: float = Field(..., alias="MDVP:Shimmer(dB)")
    shimmer_apq3: float = Field(..., alias="Shimmer:APQ3")
    shimmer_apq5: float = Field(..., alias="Shimmer:APQ5")
    mdvp_apq: float = Field(..., alias="MDVP:APQ")
    shimmer_dda: float = Field(..., alias="Shimmer:DDA")
    nhr: float = Field(..., alias="NHR")
    hnr: float = Field(..., alias="HNR")
    rpde: float = Field(..., alias="RPDE")
    dfa: float = Field(..., alias="DFA")
    spread1: float = Field(..., alias="spread1")
    spread2: float = Field(..., alias="spread2")
    d2: float = Field(..., alias="D2")
    ppe: float = Field(..., alias="PPE")

    class Config:
        populate_by_name = True
