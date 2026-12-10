import http from 'http';
import { Server } from 'socket.io';
import { env } from '../config/env';

let io: Server | null = null;

export function attachSocketServer(server: http.Server): Server {
  io = new Server(server, { cors: { origin: env.frontendUrl, methods: ['GET', 'POST', 'PATCH'] } });
  io.on('connection', (socket) => {
    socket.on('join:org', (orgId: string) => {
      if (orgId) socket.join(`org:${orgId}`);
    });
  });
  return io;
}

export function emitSocket(room: string, event: string, payload: unknown): void {
  if (io) io.to(room).emit(event, payload);
}
