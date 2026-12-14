import type { Product } from '../models/product';

/**
 * Puerto de salida para persistencia de productos.
 *
 * El núcleo trabaja con entidades completas y no conoce tablas, claves,
 * comandos, expresiones de condición ni tipos del SDK de DynamoDB. Cada
 * operación devuelve una promesa para permitir adaptadores asíncronos.
 */
export interface ProductRepository {
  /**
   * Persiste un producto nuevo y reserva su nombre de forma atómica.
   * Debe lanzar DuplicateProductNameError cuando el nombre ya está reservado.
   */
  create(product: Product): Promise<void>;

  /** Devuelve el producto o null cuando el identificador no existe. */
  findById(id: string): Promise<Product | null>;

  /**
   * Lista únicamente productos del catálogo, sin devolver los ítems técnicos
   * que el adaptador pueda utilizar para garantizar unicidad.
   */
  list(): Promise<Product[]>;

  /**
   * Persiste el estado completo de un producto existente y reconcilia la
   * reserva de su nombre. Debe lanzar ProductNotFoundError si desapareció y
   * DuplicateProductNameError si el nuevo nombre pertenece a otro producto.
   */
  update(product: Product): Promise<void>;

  /**
   * Elimina el producto y su reserva de nombre. Debe lanzar
   * ProductNotFoundError cuando el identificador no existe.
   */
  delete(id: string): Promise<void>;
}

export type ProductRepositoryPort = ProductRepository;