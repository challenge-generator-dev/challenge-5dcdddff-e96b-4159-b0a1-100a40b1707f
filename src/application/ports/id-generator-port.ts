/**
 * Puerto de generación de identidad para los nuevos productos.
 *
 * El núcleo obtiene un identificador sin importar randomUUID ni depender de una
 * librería concreta. La implementación puede cambiar entre UUID, ULID u otro
 * mecanismo sin modificar los casos de uso, y las pruebas pueden inyectar una
 * secuencia determinista.
 */
export interface IdGenerator {
  /** Genera una identidad no vacía para un producto nuevo. */
  generate(): string;
}

export type IdGeneratorPort = IdGenerator;
export type ProductIdGenerator = IdGenerator;