# DATACORE — Enterprise Data Center Infrastructure Management (DCIM)

Full-stack multi-tenant DCIM platform built with **React + TypeScript + Tailwind CSS + Vite** and **Node.js + Express + MongoDB (Mongoose, 38 Domain Collections) + Socket.IO + JWT RBAC**.

## Key Capabilities
- **9 Specialized NOC Role Portals:** `SUPER_ADMIN`, `DC_MANAGER`, `INFRA_ENGINEER`, `NETWORK_ADMIN`, `POWER_ENGINEER`, `COOLING_ENGINEER`, `SECURITY_OFFICER`, `OPS_TECHNICIAN`, and `AUDITOR`
- **Multi-Organization Tenant Isolation:** Strict `organizationId` isolation separates Vertex Cloud DataCenters from Beta Edge Infrastructure (`403` guard)
- **42U Interactive Rack Elevation & Collision Locks:** Mounting servers/switches spans target U slots cleanly and blocks overlapping assignments (`409 Conflict`) while recalculating rack power load
- **Separated Simulation vs SNMP/MQTT Telemetry & Deduplicated Alerts:** Explicit `SIMULATED` source mode tags, automated CPU/Thermal/Room-Hotspot threshold evaluation, duplicate alert deduplication, and Socket.IO updates
- **Power Usage Effectiveness (PUE) & Sustainability Analytics:** Live calculation `Total Facility Energy / IT Equipment Energy` alongside configurable electricity tariff and carbon factors
- **Maintenance, Visitor Physical Access & Audit Logs:** Complete maintenance lifecycle, integration-ready access control logs (`LOGGED_WITHOUT_PHYSICAL_DOOR_RELAY`), and CSV asset export
- **Swagger / OpenAPI Docs:** `http://localhost:8096/api-docs/`

## Quick Start
1. Backend (`http://localhost:8096`): `cd backend && npm install && npm run dev`
2. Frontend (`http://localhost:5184`): `cd frontend && npm install && npm run dev`

## Seeded Demo Accounts
- **Super Admin:** `superadmin@datacore.com` / `SuperAdmin@123`
- **DC Manager (Vertex):** `dcmanager@datacore.com` / `DcManager@123`
- **Infra Engineer:** `infra@datacore.com` / `Infra@123`
- **Network Admin:** `network@datacore.com` / `Network@123`
- **Power Engineer:** `power@datacore.com` / `Power@123`
- **Cooling Engineer:** `cooling@datacore.com` / `Cooling@123`
- **Security Officer:** `security@datacore.com` / `Security@123`
- **Ops Technician:** `tech@datacore.com` / `Tech@123`
- **Auditor:** `auditor@datacore.com` / `Auditor@123`
- **Second Tenant Admin (Isolation Test):** `betaadmin@datacore.com` / `BetaAdmin@123`
