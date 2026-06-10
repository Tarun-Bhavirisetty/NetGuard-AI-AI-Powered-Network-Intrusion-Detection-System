from sqlalchemy import Column, Integer, String, DateTime, ForeignKey
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func
from app.database.database import Base

class Alert(Base):
    __tablename__ = "alerts"

    id = Column(Integer, primary_key=True, index=True)
    threat_id = Column(Integer, ForeignKey("threats.id"))
    title = Column(String)
    description = Column(String)
    status = Column(String, default="Open") # Open, Investigating, Resolved
    created_at = Column(DateTime(timezone=True), server_default=func.now(), index=True)

    threat = relationship("Threat", back_populates="alert")
