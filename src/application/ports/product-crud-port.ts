import type { Product } from '../../domain/models/product';

/**
 * Puerto de entrada que expone los casos de uso del catálogo al adaptador HTTP.
 *
 * Las entradas llegan como `unknown` porque el cuerpo HTTP aún no es confiable:
 * la implementación debe validarlo y normalizarlo antes de construir o modificar
 * una entidad. Los identificadores también se validan dentro del caso de uso.
 *
 * Mantener este contrato libre de Express permite probar la orquestación con
 * dobles en memoria y sustituir ProductService sin cambiar las rutas.
 */
export interface ProductCrudPort {
  /** Valida la entrada, genera la identidad y persiste un producto nuevo. */
  create(input: unknown): Promise<Product>;

  /** Devuelve todos los productos del catálogo, sin ítems técnicos de soporte. */
  list(): Promise<Product[]>;

  /** Devuelve un producto o rechaza con ProductNotFoundError si no existe. */
  getById(productId: string): Promise<Product>;

  /**
   * Valida el identificador y los cambios, conserva los datos no modificados y
   * persiste el estado completo del producto existente.
   */
  update(productId: string, input: unknown): Promise<Product>;

  /** Elimina un producto existente o rechaza si el identificador no existe. */
  delete(productId: string): Promise<void>;
}

export type ProductCrudUseCase = ProductCrudPort;
export type ProductCrudServicePort = ProductCrudPort;