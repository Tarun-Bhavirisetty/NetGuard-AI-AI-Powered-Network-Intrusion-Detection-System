# NetGuard AI - Network Intrusion Detection System

NetGuard AI is a production-ready, full-stack cybersecurity application that captures and analyzes network traffic in real-time, detects malicious activity, classifies threats using machine learning, and visualizes everything through a modern SOC-style dashboard.

## Features

- **Dual Capture Mode**: Real-time packet capture (via Scapy/PyShark) and a robust Simulation Mode for generating synthetic traffic safely.
- **Attack Simulation Center**: Generate simulated attacks (Port Scan, DoS, Brute Force, etc.) and watch them flow through the detection pipeline.
- **Machine Learning Detection**: Powered by scikit-learn Random Forest, capable of classifying malicious vs. normal traffic.
- **AI Threat Explanation Engine**: Automatically generates plain-text explanations and mitigation steps for every detected threat.
- **Real-Time Dashboards**: WebSocket integration for live traffic monitoring, metrics, and alerts.
- **Advanced Topology Visualization**: React Flow integration mapping network nodes, active connections, and highlighting attack paths.
- **Threat Intelligence & Heatmaps**: Visualize attack trends, targeted hosts, and severity distributions.

## Tech Stack

- **Frontend**: Next.js 15, TypeScript, Tailwind CSS, Recharts, React Query, React Flow
- **Backend**: FastAPI, Python 3.12, SQLAlchemy, Pydantic, WebSockets, scikit-learn, Scapy
- **Database**: PostgreSQL
- **Deployment**: Docker, Docker Compose

## Quick Start (Docker)

Ensure you have Docker and Docker Compose installed.

1. Clone the repository.
2. Run the application:
   ```bash
   docker-compose up --build
   ```
3. Access the services:
   - **Frontend**: http://localhost:3000
   - **Backend API**: http://localhost:8000
   - **API Docs (Swagger)**: http://localhost:8000/api/v1/openapi.json

## Usage

1. Open `http://localhost:3000` in your browser.
2. Register a new user account and log in.
3. You will be directed to the main Dashboard showing real-time metrics.
4. **Simulation Mode**: By default, the system runs in Simulation Mode, generating background traffic.
5. Navigate to the **Simulator** page to launch a synthetic attack (e.g., Port Scan).
6. Switch to the **Threats** or **Dashboard** page to see the generated alerts in real-time.
7. Click **Investigate** on any threat to view the AI-generated explanation and mitigation strategies.

## Notes on Real Packet Capture

To enable real packet capture:
- The backend Docker container must be run with elevated privileges (e.g., `network_mode: "host"` and `cap_add: [NET_ADMIN, NET_RAW]`).
- Configure the `CAPTURE_MODE` environment variable to `real` in `backend/.env` or `docker-compose.yml`.
- Note: Docker Desktop on Windows/Mac runs in a lightweight VM, so capturing host physical network interface traffic may require native execution or specific interface bindings.
