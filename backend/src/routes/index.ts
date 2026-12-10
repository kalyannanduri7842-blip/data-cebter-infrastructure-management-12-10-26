import { Router } from 'express';
import { UserRole } from '../constants/enums';
import * as ctrl from '../controllers/datacoreController';
import { authenticate, authorize } from '../middlewares/authMiddleware';

const router = Router();

router.get('/health', ctrl.health);
router.post('/auth/login', ctrl.login);
router.post('/auth/refresh', ctrl.refresh);

router.use(authenticate);

// Super Admin Organization & DC Provisioning
router.post('/organizations', authorize(UserRole.SUPER_ADMIN), ctrl.provisionOrg);
router.get('/governance', ctrl.auditAndGovernance);

// Facilities, Racks, Assets & Live Telemetry
router.get('/infrastructure', ctrl.getInfrastructureOverview);
router.post('/assets/mount', authorize(UserRole.INFRA_ENGINEER, UserRole.DC_MANAGER, UserRole.SUPER_ADMIN), ctrl.mountAsset);
router.post('/telemetry', authorize(UserRole.INFRA_ENGINEER, UserRole.DC_MANAGER, UserRole.OPS_TECHNICIAN, UserRole.SUPER_ADMIN), ctrl.pushTelemetry);

// Power, PUE & Environmental Cooling
router.get('/power-cooling', ctrl.powerCoolingOverview);
router.post('/power/readings', authorize(UserRole.POWER_ENGINEER, UserRole.DC_MANAGER, UserRole.SUPER_ADMIN), ctrl.recordPower);
router.post('/cooling/readings', authorize(UserRole.COOLING_ENGINEER, UserRole.DC_MANAGER, UserRole.SUPER_ADMIN), ctrl.recordEnvironment);

// Network Topology
router.get('/network/topology', ctrl.networkTopology);

// Alerts, Incidents & Maintenance
router.get('/alerts-maintenance', ctrl.alertsAndMaintenance);
router.patch('/alerts/:id', ctrl.updateAlert);
router.post('/maintenance', ctrl.createMaintenance);
router.patch('/maintenance/:id', authorize(UserRole.DC_MANAGER, UserRole.INFRA_ENGINEER, UserRole.OPS_TECHNICIAN, UserRole.POWER_ENGINEER, UserRole.COOLING_ENGINEER, UserRole.SUPER_ADMIN), ctrl.updateMaintenance);

// Physical Access Security
router.get('/access/overview', ctrl.accessSecurityOverview);
router.post('/access/requests', ctrl.createAccessRequest);
router.patch('/access/requests/:id', authorize(UserRole.SECURITY_OFFICER, UserRole.DC_MANAGER, UserRole.SUPER_ADMIN), ctrl.reviewAccessRequest);

// Analytics, Reports & Notifications
router.get('/analytics', ctrl.analytics);
router.get('/reports/export-csv', ctrl.exportReportCsv);
router.get('/notifications', ctrl.notifications);
router.post('/notifications/read-all', ctrl.notifications);

export default router;
