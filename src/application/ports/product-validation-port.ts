import type {
  CreateProductInput,
  UpdateProductInput,
} from '../dto/product-inputs';

/**
 * Puerto de validación de las entradas del catálogo.
 *
 * Separa las reglas de aplicación de la orquestación CRUD y del transporte.
 * Cada operación recibe datos no confiables, rechaza payloads malformados y
 * devuelve únicamente los campos normalizados que el caso de uso puede usar.
 */
export interface ProductValidation {
  /**
   * Exige name y category, valida price y stock, rechaza propiedades ajenas al
   * contrato y devuelve los valores listos para crear el producto.
   */
  validateCreate(input: unknown): CreateProductInput;

  /**
   * Valida el identificador y exige al menos un cambio permitido. Los campos
   * ausentes se omiten para que el servicio conserve su valor actual.
   */
  validateUpdate(productId: string, input: unknown): UpdateProductInput;

  /**
   * Comprueba que el identificador sea utilizable y devuelve su forma
   * normalizada. Un identificador vacío o malformado debe rechazarse.
   */
  validateId(productId: string): string;
}

export type ProductValidationPort = ProductValidation;
export type ProductInputValidation = ProductValidation;