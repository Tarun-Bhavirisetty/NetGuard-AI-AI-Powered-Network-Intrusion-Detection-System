from pydantic import BaseModel
from typing import Optional

class SimulationRequest(BaseModel):
    attack_type: str # port_scan, dos, brute_force, suspicious_burst
    intensity: str # low, medium, high
    duration_seconds: int

class SimulationResponse(BaseModel):
    status: str
    message: str
    simulation_id: str
