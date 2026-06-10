from app.ml.model import ml_model
from app.models.packet import Packet
from app.models.threat import Threat
from app.models.alert import Alert
from sqlalchemy.orm import Session
import asyncio
from app.websocket.manager import manager
from app.core.logger import get_logger

logger = get_logger(__name__)

class ThreatEngine:
    def process(self, packet: Packet, db: Session):
        features = [packet.src_port, packet.dst_port, packet.packet_size]
        prediction, confidence = ml_model.predict(features)

        # Basic heuristic for demo purposes alongside ML
        if packet.tcp_flags == "S" and packet.packet_size == 60:
            prediction = 1 # Force malicious for port scan
            threat_type = "Port Scan"
        elif packet.packet_size > 1400:
            threat_type = "DoS Attempt"
        else:
            threat_type = "Suspicious Activity"

        if prediction == 1:
            severity = self._determine_severity(confidence, threat_type)
            explanation, mitigation = self._explain_threat(threat_type, packet)

            threat = Threat(
                packet_id=packet.id,
                threat_type=threat_type,
                severity=severity,
                confidence_score=confidence,
                explanation=explanation,
                mitigation=mitigation
            )
            db.add(threat)
            db.flush() # To get threat.id

            alert = Alert(
                threat_id=threat.id,
                title=f"New {threat_type} detected",
                description=explanation,
                status="Open"
            )
            db.add(alert)
            db.commit()
            
            logger.warning(f"Threat Detected! Type: {threat_type}, Severity: {severity}, IP: {packet.src_ip}")

            # Broadcast threat
            loop = asyncio.get_event_loop()
            threat_msg = {
                "type": "NEW_THREAT",
                "id": threat.id,
                "threat_type": threat.threat_type,
                "severity": threat.severity,
                "src_ip": packet.src_ip,
                "dst_ip": packet.dst_ip
            }
            if loop.is_running():
                asyncio.create_task(manager.broadcast(threat_msg))

    def _determine_severity(self, confidence: float, threat_type: str) -> str:
        if threat_type == "DoS Attempt":
            return "Critical"
        if confidence > 0.9:
            return "High"
        elif confidence > 0.7:
            return "Medium"
        return "Low"

    def _explain_threat(self, threat_type: str, packet: Packet) -> tuple[str, str]:
        if threat_type == "Port Scan":
            reason = f"Source IP {packet.src_ip} is sending isolated SYN packets to multiple ports."
            mitigation = f"Temporarily block IP {packet.src_ip} at the firewall and monitor."
        elif threat_type == "DoS Attempt":
            reason = f"Source IP {packet.src_ip} is sending excessively large packets ({packet.packet_size} bytes)."
            mitigation = f"Rate limit traffic from {packet.src_ip} and configure anti-DDoS rules."
        else:
            reason = f"ML model detected anomalous behavior from {packet.src_ip} with high confidence."
            mitigation = "Investigate connection logs for suspicious activity."
        return reason, mitigation

threat_engine = ThreatEngine()
