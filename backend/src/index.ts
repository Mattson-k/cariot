import { createApp } from './app';
import { loadConfig } from './config';

const config = loadConfig();
const app = createApp(config);
const server = app.listen(config.port, () => {
  console.log(`[HTTP] Cariot backend listening on port ${config.port}`);
});
server.requestTimeout = 15_000;
server.headersTimeout = 16_000;
server.keepAliveTimeout = 5_000;
server.maxRequestsPerSocket = 1_000;

function shutdown(signal: string) {
  console.log(`[HTTP] ${signal} received; shutting down`);
  const forceShutdown = setTimeout(() => {
    console.error('[HTTP] Graceful shutdown timed out');
    server.closeAllConnections();
    process.exitCode = 1;
  }, 10_000);
  forceShutdown.unref();

  server.close((error) => {
    clearTimeout(forceShutdown);
    if (error) {
      console.error('[HTTP] Graceful shutdown failed', error);
      process.exitCode = 1;
    }
  });
}

process.once('SIGTERM', () => shutdown('SIGTERM'));
process.once('SIGINT', () => shutdown('SIGINT'));
