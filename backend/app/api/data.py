from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from sqlalchemy import desc
from app.database.database import get_db
from app.models.packet import Packet
from app.models.threat import Threat
from app.models.alert import Alert
from app.api.deps import get_current_active_user

router = APIRouter()

@router.get("/packets")
def get_packets(limit: int = 100, db: Session = Depends(get_db), current_user = Depends(get_current_active_user)):
    return db.query(Packet).order_by(desc(Packet.timestamp)).limit(limit).all()

@router.get("/threats")
def get_threats(limit: int = 100, db: Session = Depends(get_db), current_user = Depends(get_current_active_user)):
    return db.query(Threat).order_by(desc(Threat.created_at)).limit(limit).all()

@router.get("/threats/{threat_id}")
def get_threat(threat_id: int, db: Session = Depends(get_db), current_user = Depends(get_current_active_user)):
    threat = db.query(Threat).filter(Threat.id == threat_id).first()
    if threat:
        # Also return associated packet
        return {"threat": threat, "packet": threat.packet}
    return {"error": "Threat not found"}

@router.get("/alerts")
def get_alerts(limit: int = 100, db: Session = Depends(get_db), current_user = Depends(get_current_active_user)):
    return db.query(Alert).order_by(desc(Alert.created_at)).limit(limit).all()

@router.get("/stats")
def get_dashboard_stats(db: Session = Depends(get_db), current_user = Depends(get_current_active_user)):
    total_packets = db.query(Packet).count()
    threats_detected = db.query(Threat).count()
    critical_alerts = db.query(Alert).filter(Alert.status == "Open").count()
    return {
        "total_packets": total_packets,
        "threats_detected": threats_detected,
        "critical_alerts": critical_alerts,
        "active_connections": 124, # Mocked for demonstration
        "detection_accuracy": "98.5%",
        "avg_response_time": "12ms"
    }
