# DATACORE — DCIM System Architecture & Database Design

## 1. Platform Overview
- **Frontend (`frontend/`, port `5184`):** React 18, TypeScript, Vite (`@rollup/wasm-node`), Tailwind CSS (Dark/Light operational theme), Redux Toolkit, TanStack React Query, React Router v7, Recharts, Socket.IO Client.
- **Backend (`backend/`, port `8096`):** Express, TypeScript, Mongoose (38 Domain Collections), JWT Access/Refresh RBAC, Helmet, Rate Limiting, Swagger UI (`/api-docs`), Socket.IO real-time telemetry & alerts.
- **Multi-Tenant Organization Isolation:** Every tenant-owned facility, rack, asset, reading, alert, maintenance record, and audit entry carries `organizationId` and is filtered server-side for all roles except `SUPER_ADMIN`.

## 2. Telemetry Separation & Power Efficiency (PUE)
- All `TelemetryRecord`, `PowerReading`, and `EnvironmentalReading` rows record `sourceMode` (`SIMULATED` or `SNMP_MQTT_CONNECTOR`), `sourceName`, and `recordedAt` so development simulations are strictly separated from hardware integrations.
- **PUE Formula:** `PUE = Total Facility Energy (kWh) / IT Equipment Energy (kWh)` calculated directly from persisted `EnergyRecord` / `PowerReading` telemetry alongside configurable electricity tariff and carbon factors.

## 3. Nine Role Portals
1. `SUPER_ADMIN` (`/super-admin`): Multi-org governance, data centers, global alerts & system settings.
2. `DC_MANAGER` (`/dc-manager`): Facility health, rack utilization, PUE & maintenance approvals.
3. `INFRA_ENGINEER` (`/infra-engineer`): Interactive rack units (conflict-locked), physical/VM servers & asset lifecycle.
4. `NETWORK_ADMIN` (`/network-admin`): Switches, routers, firewalls, IP/VLAN topology & link telemetry.
5. `POWER_ENGINEER` (`/power-engineer`): UPS, generators, PDUs, power load curves & PUE tracking.
6. `COOLING_ENGINEER` (`/cooling-engineer`): Room thermal sensors, CRAC/chiller units, humidity & hotspot thresholds.
7. `SECURITY_OFFICER` (`/security`): Visitor entry requests, access logs, restricted cages & security incidents.
8. `OPS_TECHNICIAN` (`/technician`): Assigned maintenance checklist, alert acknowledgement & resolution.
9. `AUDITOR` (`/auditor`): Immutable audit log explorer, compliance inspection & downloadable CSV reports.
