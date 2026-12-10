import request from 'supertest';
import { createApp } from '../app';
import { connectDatabase, disconnectDatabase } from '../config/database';
import { seedDatacoreData } from '../scripts/seedData';

const app = createApp();

beforeAll(async () => {
  await connectDatabase();
  await seedDatacoreData();
});

afterAll(async () => {
  await disconnectDatabase();
});

describe('DATACORE Enterprise DCIM Isolation & End-to-End Tests', () => {
  it('enforces multi-organization data isolation and RBAC rules', async () => {
    const betaL = await request(app).post('/api/v1/auth/login').send({ email: 'betaadmin@datacore.com', password: 'BetaAdmin@123' });
    expect(betaL.status).toBe(200);
    const betaTok = betaL.body.data.accessToken;

    const betaInfra = await request(app).get('/api/v1/infrastructure').set('Authorization', `Bearer ${betaTok}`);
    expect(betaInfra.status).toBe(200);
    expect(betaInfra.body.data.assets.every((a: { assetCode: string }) => a.assetCode.startsWith('BETA'))).toBe(true);

    // Non-SuperAdmin cannot provision organizations
    const orgDenied = await request(app).post('/api/v1/organizations').set('Authorization', `Bearer ${betaTok}`).send({ orgName: 'Hack', code: 'HCK', city: 'BLR', dcName: 'H' });
    expect(orgDenied.status).toBe(403);
  });

  it('executes E2E workflows: rack U collision guard, simulated telemetry -> threshold alert & deduplication, PUE computation, maintenance & access review', async () => {
    const [infraL, pwrL, coolL, secL, dcL] = await Promise.all([
      request(app).post('/api/v1/auth/login').send({ email: 'infra@datacore.com', password: 'Infra@123' }),
      request(app).post('/api/v1/auth/login').send({ email: 'power@datacore.com', password: 'Power@123' }),
      request(app).post('/api/v1/auth/login').send({ email: 'cooling@datacore.com', password: 'Cooling@123' }),
      request(app).post('/api/v1/auth/login').send({ email: 'security@datacore.com', password: 'Security@123' }),
      request(app).post('/api/v1/auth/login').send({ email: 'dcmanager@datacore.com', password: 'DcManager@123' }),
    ]);

    const infraTok = infraL.body.data.accessToken;
    const pwrTok = pwrL.body.data.accessToken;
    const coolTok = coolL.body.data.accessToken;
    const secTok = secL.body.data.accessToken;
    const dcTok = dcL.body.data.accessToken;

    const ov = await request(app).get('/api/v1/infrastructure').set('Authorization', `Bearer ${infraTok}`);
    const rackId = ov.body.data.racks[0]._id;
    const dcId = ov.body.data.dataCenters[0]._id;
    const roomId = ov.body.data.rooms[0]._id;

    // 1. Overlapping rack unit mount prevented (U1-U2 occupied -> 409)
    const clashMount = await request(app)
      .post('/api/v1/assets/mount')
      .set('Authorization', `Bearer ${infraTok}`)
      .send({ rackId, startUnitU: 2, heightUnitsU: 2, name: 'Clash Node', category: 'SERVER' });
    expect(clashMount.status).toBe(409);

    // Valid rack unit mount at U10-U11
    const okMount = await request(app)
      .post('/api/v1/assets/mount')
      .set('Authorization', `Bearer ${infraTok}`)
      .send({ rackId, startUnitU: 10, heightUnitsU: 2, name: 'HPE DL380 Storage', category: 'SERVER', ratedPowerWatts: 900 });
    expect(okMount.status).toBe(201);

    // 2. Simulated telemetry threshold breach -> alert created + duplicate telemetry deduplicated
    const t1 = await request(app)
      .post('/api/v1/telemetry')
      .set('Authorization', `Bearer ${infraTok}`)
      .send({ assetId: okMount.body.data._id, cpuPct: 94, memoryPct: 82, tempC: 35, sourceMode: 'SIMULATED' });
    expect(t1.status).toBe(201);
    expect(t1.body.data.telemetry.sourceMode).toBe('SIMULATED');
    expect(t1.body.data.alerts.length).toBe(2);

    const t2 = await request(app)
      .post('/api/v1/telemetry')
      .set('Authorization', `Bearer ${infraTok}`)
      .send({ assetId: okMount.body.data._id, cpuPct: 95, memoryPct: 85, tempC: 36, sourceMode: 'SIMULATED' });
    expect(t2.status).toBe(201);
    expect(t2.body.data.alerts[0].deduplicated).toBe(true);

    // 3. PUE Calculation = totalFacilityKw / itEquipmentKw
    const pueRes = await request(app)
      .post('/api/v1/power/readings')
      .set('Authorization', `Bearer ${pwrTok}`)
      .send({ dataCenterId: dcId, totalFacilityKw: 1500, itEquipmentKw: 1000, sourceMode: 'SIMULATED' });
    expect(pueRes.status).toBe(201);
    expect(pueRes.body.data.reading.pueRatio).toBe(1.5);

    // 4. Cooling hotspot alert
    const envRes = await request(app)
      .post('/api/v1/cooling/readings')
      .set('Authorization', `Bearer ${coolTok}`)
      .send({ roomId, temperatureC: 31, humidityPct: 55, sourceMode: 'SIMULATED' });
    expect(envRes.status).toBe(201);
    expect(envRes.body.data.alert.alert.severity).toBe('HIGH');

    // 5. Maintenance & Physical Access Review
    const amBefore = await request(app).get('/api/v1/alerts-maintenance').set('Authorization', `Bearer ${dcTok}`);
    const maintId = amBefore.body.data.maintenanceRequests[0]._id;
    const updMaint = await request(app)
      .patch(`/api/v1/maintenance/${maintId}`)
      .set('Authorization', `Bearer ${dcTok}`)
      .send({ status: 'COMPLETED', completionNotes: 'Verified' });
    expect(updMaint.status).toBe(200);

    const accBefore = await request(app).get('/api/v1/access/overview').set('Authorization', `Bearer ${secTok}`);
    const reqId = accBefore.body.data.requests[0]._id;
    const accOk = await request(app).patch(`/api/v1/access/requests/${reqId}`).set('Authorization', `Bearer ${secTok}`).send({ decision: 'APPROVED' });
    expect(accOk.status).toBe(200);
    expect(accOk.body.data.status).toBe('APPROVED');
  });
});
