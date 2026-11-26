const path = require('node:path');
const { createService } = require('./app');

const host = process.env.HOST || '127.0.0.1';
const port = Number(process.env.PORT || 48180);
if (!Number.isInteger(port) || port < 0 || port > 65535) {
  throw new Error('PORT 必须是 0 到 65535 之间的整数');
}

const service = createService({
  dataDir: process.env.DATA_DIR || path.join(__dirname, 'data'),
  dbPath: process.env.DB_PATH || '',
  jwtSecret: process.env.JWT_SECRET || '',
});

service.server.listen(port, host, () => {
  const address = service.server.address();
  const actualPort = typeof address === 'object' && address ? address.port : port;
  console.log(`XCP IM server listening on http://${host}:${actualPort}`);
});

service.server.on('error', (error) => {
  console.error('服务启动失败:', error.message);
  process.exitCode = 1;
});

let shuttingDown = false;
async function shutdown() {
  if (shuttingDown) return;
  shuttingDown = true;
  await service.close();
  process.exit(0);
}
process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);
