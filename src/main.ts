import type { AppOverrides } from './app';
import {
  registerGracefulShutdown,
  startHttpServer,
  type RunningHttpServer,
} from './server';

/**
 * Punto de entrada programático de la API de productos.
 *
 * Mantiene separada la composición de Express del ciclo de vida del proceso:
 * las pruebas pueden construir la aplicación sin abrir puertos y el arranque
 * real obtiene además el cierre ordenado ante señales del sistema operativo.
 */
export function bootstrap(overrides: AppOverrides = {}): RunningHttpServer {
  try {
    const running = startHttpServer(overrides);
    registerGracefulShutdown(running);
    return running;
  } catch (error) {
    console.error('[bootstrap] unable to start product API', error);
    throw error;
  }
}

/** Ejecuta el proceso HTTP con la configuración obtenida del entorno. */
export function run(): RunningHttpServer {
  return bootstrap();
}

if (require.main === module) {
  run();
}