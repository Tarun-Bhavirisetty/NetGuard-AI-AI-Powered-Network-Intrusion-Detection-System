import threading
import time
import random
import asyncio
from datetime import datetime
from app.database.database import SessionLocal
from app.models.packet import Packet
from app.websocket.manager import manager
from app.core.config import settings
from app.core.logger import get_logger

logger = get_logger(__name__)

class CaptureService:
    def __init__(self):
        self.is_running = False
        self.mode = settings.CAPTURE_MODE
        self.capture_thread = None

    def start(self):
        if self.is_running:
            return
        self.is_running = True
        if self.mode == "simulation":
            logger.info("Starting Simulation Capture Mode")
            self.capture_thread = threading.Thread(target=self._run_simulation, daemon=True)
        else:
            logger.info("Starting Real Capture Mode")
            self.capture_thread = threading.Thread(target=self._run_real_capture, daemon=True)
        self.capture_thread.start()

    def stop(self):
        self.is_running = False

    def _run_simulation(self):
        # Generate synthetic background traffic
        protocols = ["TCP", "UDP", "ICMP", "DNS", "HTTPS"]
        while self.is_running:
            packet_data = {
                "src_ip": f"192.168.1.{random.randint(2, 254)}",
                "dst_ip": f"10.0.0.{random.randint(1, 100)}",
                "protocol": random.choice(protocols),
                "src_port": random.randint(1024, 65535),
                "dst_port": random.choice([80, 443, 53, 22, 3306]),
                "packet_size": random.randint(40, 1500),
                "tcp_flags": random.choice(["S", "PA", "A", "FA", None]),
            }
            self._process_packet(packet_data)
            time.sleep(random.uniform(0.1, 1.0)) # Simulate varying traffic load

    def _run_real_capture(self):
        # Placeholder for Scapy/PyShark
        # Requires root privileges and interface config
        # from scapy.all import sniff
        # sniff(prn=self._scapy_callback, store=0)
        pass

    def _scapy_callback(self, pkt):
        # Extract metadata
        pass

    def _process_packet(self, packet_data: dict):
        from app.ml.engine import threat_engine
        
        db = SessionLocal()
        try:
            packet = Packet(**packet_data)
            db.add(packet)
            db.commit()
            db.refresh(packet)
            
            # ML inference
            threat_engine.process(packet, db)
            
            # Broadcast via WebSocket
            packet_dict = {
                "id": packet.id,
                "src_ip": packet.src_ip,
                "dst_ip": packet.dst_ip,
                "protocol": packet.protocol,
                "src_port": packet.src_port,
                "dst_port": packet.dst_port,
                "packet_size": packet.packet_size,
                "timestamp": packet.timestamp.isoformat() if packet.timestamp else datetime.utcnow().isoformat(),
                "type": "NEW_PACKET"
            }
            # Use asyncio.run to execute the coroutine in this synchronous background thread
            asyncio.run(manager.broadcast(packet_dict))

        except Exception as e:
            logger.error(f"Error processing packet: {e}", exc_info=True)
        finally:
            db.close()

    def simulate_attack(self, attack_type: str, intensity: str, duration: int):
        # Generate a burst of specific packets based on attack_type
        # This can be run in a separate thread
        logger.info(f"Initiating attack simulation: {attack_type} (Intensity: {intensity}, Duration: {duration}s)")
        def attack_worker():
            end_time = time.time() + duration
            delay = 0.01 if intensity == "high" else 0.1
            while time.time() < end_time and self.is_running:
                packet_data = self._generate_attack_packet(attack_type)
                self._process_packet(packet_data)
                time.sleep(delay)
        
        threading.Thread(target=attack_worker, daemon=True).start()
        
    def _generate_attack_packet(self, attack_type: str) -> dict:
        if attack_type == "port_scan":
            return {
                "src_ip": "185.23.44.11",
                "dst_ip": "192.168.1.10",
                "protocol": "TCP",
                "src_port": random.randint(1024, 65535),
                "dst_port": random.randint(1, 1024),
                "packet_size": 60,
                "tcp_flags": "S"
            }
        elif attack_type == "dos":
             return {
                "src_ip": f"{random.randint(1,255)}.{random.randint(1,255)}.{random.randint(1,255)}.{random.randint(1,255)}",
                "dst_ip": "192.168.1.10",
                "protocol": "TCP",
                "src_port": random.randint(1024, 65535),
                "dst_port": 80,
                "packet_size": 1500,
                "tcp_flags": "S"
            }
        # Add others...
        return {
                "src_ip": "unknown",
                "dst_ip": "unknown",
                "protocol": "UNKNOWN",
                "src_port": 0,
                "dst_port": 0,
                "packet_size": 0,
                "tcp_flags": ""
            }

capture_service = CaptureService()
