import http from 'http';
import { createApp } from './app';
import { connectDatabase, getDbMode } from './config/database';
import { env } from './config/env';
import { seedDatacoreData } from './scripts/seedData';
import { attachSocketServer } from './sockets/socketManager';

async function bootstrap() {
  await connectDatabase();
  await seedDatacoreData();

  const app = createApp();
  const server = http.createServer(app);
  attachSocketServer(server);

  server.listen(env.port, () => {
    console.log(`[DATACORE Backend] Running at http://localhost:${env.port} | DB=${getDbMode()} | Swagger=/api-docs`);
  });
}

bootstrap().catch((err) => {
  console.error('[DATACORE Backend] Fatal error:', err);
  process.exit(1);
});
