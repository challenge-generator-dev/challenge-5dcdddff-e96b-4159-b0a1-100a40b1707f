import 'dotenv/config';

import type { Server } from 'node:http';

import { createApp, type AppOverrides } from './app';
import {
  loadEnvironment,
  type EnvironmentConfig,
} from './infrastructure/config/environment';

export interface RunningHttpServer {
  readonly server: Server;
  readonly environment: EnvironmentConfig;
  close(): Promise<void>;
}

const SHUTDOWN_TIMEOUT_MS = 10_000;

function closeHttpServer(server: Server): Promise<void> {
  return new Promise((resolve, reject) => {
    server.close((error) => {
      if (error) {
        reject(error);
        return;
      }
      resolve();
    });

    // Libera sockets keep-alive para que el cierre no quede esperando.
    server.closeIdleConnections();
  });
}

/**
 * Carga la configuración e inicia el listener HTTP. No abre conexiones con
 * DynamoDB ni ejecuta tareas de infraestructura: el servidor queda disponible
 * aunque un servicio externo todavía no responda.
 */
export function startHttpServer(
  overrides: AppOverrides = {},
): RunningHttpServer {
  const environment = overrides.environment ?? loadEnvironment();
  const app = createApp({ ...overrides, environment });

  const server = app.listen(environment.port, () => {
    console.log(
      `[server] product API listening on http://localhost:${environment.port}`,
    );
    console.log(
      `[server] health check available at http://localhost:${environment.port}/health`,
    );
  });

  server.on('error', (error) => {
    console.error('[server] HTTP listener error', error);
  });

  return {
    server,
    environment,
    close: () => closeHttpServer(server),
  };
}

/**
 * Registra una única política de apagado para SIGINT y SIGTERM. El timeout
 * evita que conexiones abiertas mantengan el proceso vivo indefinidamente.
 */
export function registerGracefulShutdown(running: RunningHttpServer): void {
  let shuttingDown = false;

  const shutdown = (signal: NodeJS.Signals): void => {
    if (shuttingDown) {
      return;
    }
    shuttingDown = true;

    console.log(`[server] received ${signal}, shutting down`);

    const forcedExit = setTimeout(() => {
      console.error('[server] graceful shutdown timed out');
      process.exit(1);
    }, SHUTDOWN_TIMEOUT_MS);
    forcedExit.unref();

    running
      .close()
      .then(() => {
        clearTimeout(forcedExit);
        console.log('[server] HTTP listener closed');
        process.exit(0);
      })
      .catch((error: unknown) => {
        clearTimeout(forcedExit);
        console.error('[server] error while closing HTTP listener', error);
        process.exit(1);
      });
  };

  process.once('SIGINT', () => shutdown('SIGINT'));
  process.once('SIGTERM', () => shutdown('SIGTERM'));
}

export function runServerProcess(): RunningHttpServer {
  const running = startHttpServer();
  registerGracefulShutdown(running);
  return running;
}

if (require.main === module) {
  runServerProcess();
}