from sqlalchemy import Column, Integer, String, DateTime, Float, ForeignKey
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func
from app.database.database import Base

class Threat(Base):
    __tablename__ = "threats"

    id = Column(Integer, primary_key=True, index=True)
    packet_id = Column(Integer, ForeignKey("packets.id"))
    threat_type = Column(String, index=True)
    severity = Column(String) # Low, Medium, High, Critical
    confidence_score = Column(Float)
    created_at = Column(DateTime(timezone=True), server_default=func.now(), index=True)
    
    # AI Explanation engine fields
    explanation = Column(String, nullable=True)
    mitigation = Column(String, nullable=True)

    packet = relationship("Packet", back_populates="threat")
    alert = relationship("Alert", back_populates="threat", uselist=False)
