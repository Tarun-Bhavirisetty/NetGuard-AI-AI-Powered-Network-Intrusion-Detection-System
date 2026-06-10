from sqlalchemy import Column, Integer, String, DateTime, Float
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func
from app.database.database import Base

class Packet(Base):
    __tablename__ = "packets"

    id = Column(Integer, primary_key=True, index=True)
    src_ip = Column(String, index=True)
    dst_ip = Column(String, index=True)
    protocol = Column(String)
    src_port = Column(Integer)
    dst_port = Column(Integer)
    packet_size = Column(Integer)
    tcp_flags = Column(String, nullable=True)
    timestamp = Column(DateTime(timezone=True), server_default=func.now(), index=True)
    
    threat = relationship("Threat", back_populates="packet", uselist=False)
