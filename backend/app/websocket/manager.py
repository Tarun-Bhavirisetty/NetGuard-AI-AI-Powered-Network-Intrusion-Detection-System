from fastapi import WebSocket
from typing import List, Dict
import json
import asyncio
from app.core.logger import get_logger

logger = get_logger(__name__)

class ConnectionManager:
    def __init__(self):
        self.active_connections: List[WebSocket] = []

    async def connect(self, websocket: WebSocket):
        await websocket.accept()
        self.active_connections.append(websocket)
        logger.info(f"WebSocket client connected. Total connections: {len(self.active_connections)}")

    def disconnect(self, websocket: WebSocket):
        if websocket in self.active_connections:
            self.active_connections.remove(websocket)
            logger.info(f"WebSocket client disconnected. Total connections: {len(self.active_connections)}")

    async def broadcast(self, message: dict):
        # Convert dict to JSON string if needed, or send_json
        for connection in self.active_connections:
            try:
                await connection.send_json(message)
            except Exception as e:
                # Handle dropped connections
                self.disconnect(connection)

manager = ConnectionManager()
