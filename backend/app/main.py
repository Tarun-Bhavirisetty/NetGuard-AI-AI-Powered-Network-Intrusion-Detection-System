from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.core.config import settings
from app.database.database import engine, Base
from app.api import auth
from app.websocket.manager import manager
from fastapi import WebSocket, WebSocketDisconnect
from app.core.logger import get_logger

logger = get_logger(__name__)

# Import all models so Base.metadata.create_all can find them
from app.models import user, packet, threat, alert

# Create tables
Base.metadata.create_all(bind=engine)

app = FastAPI(
    title=settings.PROJECT_NAME,
    openapi_url=f"{settings.API_V1_STR}/openapi.json"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth.router, prefix=f"{settings.API_V1_STR}/auth", tags=["auth"])

from app.api import simulator
app.include_router(simulator.router, prefix=f"{settings.API_V1_STR}/simulator", tags=["simulator"])

from app.api import data
app.include_router(data.router, prefix=f"{settings.API_V1_STR}/data", tags=["data"])

@app.on_event("startup")
def startup_event():
    logger.info("Starting NetGuard AI backend services...")
    from app.services.capture import capture_service
    capture_service.start()

@app.on_event("shutdown")
def shutdown_event():
    logger.info("Shutting down NetGuard AI backend services...")
    from app.services.capture import capture_service
    capture_service.stop()

@app.websocket("/ws")
async def websocket_endpoint(websocket: WebSocket):
    await manager.connect(websocket)
    try:
        while True:
            # We don't expect much client->server over WS, mostly server->client
            data = await websocket.receive_text()
    except WebSocketDisconnect:
        manager.disconnect(websocket)

@app.get("/")
def root():
    return {"message": "Welcome to NetGuard AI Backend"}
