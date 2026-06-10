from fastapi import APIRouter, Depends, BackgroundTasks
import uuid
from app.schemas.simulation import SimulationRequest, SimulationResponse
from app.services.capture import capture_service
from app.api.deps import get_current_active_user

router = APIRouter()

@router.post("/start", response_model=SimulationResponse)
def start_attack_simulation(
    request: SimulationRequest,
    current_user = Depends(get_current_active_user)
):
    sim_id = str(uuid.uuid4())
    capture_service.simulate_attack(
        attack_type=request.attack_type,
        intensity=request.intensity,
        duration=request.duration_seconds
    )
    return SimulationResponse(
        status="success",
        message=f"Started {request.attack_type} attack simulation.",
        simulation_id=sim_id
    )
