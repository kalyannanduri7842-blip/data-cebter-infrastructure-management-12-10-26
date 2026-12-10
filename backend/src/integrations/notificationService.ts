import nodemailer from 'nodemailer';
import { env } from '../config/env';
import { AuditLog, Notification } from '../models';

export function getConnectorStatus() {
  return {
    emailSmtp: env.smtpHost ? 'CONFIGURED' : 'NOT_CONFIGURED',
    snmp: env.snmpCommunity ? 'CONFIGURED' : 'NOT_CONFIGURED',
    mqtt: env.mqttBrokerUrl ? 'CONFIGURED' : 'NOT_CONFIGURED',
  };
}

export async function sendEmailIfConfigured(to: string, subject: string, text: string) {
  if (!env.smtpHost || !env.smtpUser) return { delivered: false, status: 'NOT_CONFIGURED' };
  const t = nodemailer.createTransport({ host: env.smtpHost, port: env.smtpPort, auth: { user: env.smtpUser, pass: env.smtpPass } });
  await t.sendMail({ from: env.smtpUser, to, subject, text });
  return { delivered: true, status: 'DELIVERED' };
}

export async function notifyUser(input: { userId: string; title: string; message: string; severity?: string }) {
  return Notification.create({ userId: input.userId, title: input.title, message: input.message, severity: input.severity || 'INFO' });
}

export async function recordAudit(input: { organizationId?: string; actorId?: string; actorRole?: string; action: string; resource: string; details?: string }) {
  return AuditLog.create(input);
}
