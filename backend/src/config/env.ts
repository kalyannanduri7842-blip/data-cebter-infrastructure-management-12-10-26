import dotenv from 'dotenv';
dotenv.config();

export const env = {
  port: Number(process.env.PORT || 8096),
  frontendUrl: process.env.FRONTEND_URL || 'http://localhost:5184',
  mongoUri: process.env.MONGO_URI || '',
  redisUrl: process.env.REDIS_URL || '',
  jwtAccessSecret: process.env.JWT_ACCESS_SECRET || 'datacore-dev-access-secret',
  jwtRefreshSecret: process.env.JWT_REFRESH_SECRET || 'datacore-dev-refresh-secret',
  jwtAccessExpiresIn: '2h',
  jwtRefreshExpiresIn: '7d',
  tariffInrPerKwh: Number(process.env.TARIFF_INR_PER_KWH || 8.5),
  carbonKgPerKwh: Number(process.env.CARBON_KG_PER_KWH || 0.72),
  smtpHost: process.env.SMTP_HOST || '',
  smtpPort: Number(process.env.SMTP_PORT || 587),
  smtpUser: process.env.SMTP_USER || '',
  smtpPass: process.env.SMTP_PASS || '',
  snmpCommunity: process.env.SNMP_COMMUNITY || '',
  mqttBrokerUrl: process.env.MQTT_BROKER_URL || '',
};
