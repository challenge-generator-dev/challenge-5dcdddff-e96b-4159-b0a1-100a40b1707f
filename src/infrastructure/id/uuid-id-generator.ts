import { randomUUID } from 'node:crypto';

import type { IdGenerator } from '../../application/ports/id-generator-port';

/**
 * Adaptador de salida que resuelve la generación de identidad del dominio
 * usando UUID versión 4 producidos por el runtime de Node.js.
 *
 * No depende de librerías externas ni de servicios de AWS: la unicidad la
 * aporta randomUUID de node:crypto. Se mantiene como clase sin estado para
 * poder inyectarla en los casos de uso y sustituirla por dobles en pruebas.
 */
export class UuidIdGenerator {
  /** Genera un identificador único con formato UUID v4. */
  generate(): string {
    return randomUUID();
  }

  /** Alias explícito para consumidores que nombran la operación generateId. */
  generateId(): string {
    return this.generate();
  }

  /** Alias explícito para consumidores que nombran la operación nextId. */
  nextId(): string {
    return this.generate();
  }
}

/**
 * Referencia al puerto de aplicación que este adaptador satisface de forma
 * estructural. El núcleo depende del contrato IdGenerator, nunca de esta clase.
 */
export type UuidIdGeneratorPort = IdGenerator;

/** Construye el adaptador listo para la composición de dependencias. */
export function createUuidIdGenerator(): UuidIdGenerator {
  return new UuidIdGenerator();
}

export default UuidIdGenerator;