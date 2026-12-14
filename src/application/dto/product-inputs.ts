/**
 * Datos admitidos para registrar un producto. Este contrato pertenece a la
 * aplicación: no incluye identificador, marcas de tiempo ni metadatos de
 * persistencia, porque esos valores los produce el sistema.
 */
export interface CreateProductInput {
  name: string;
  price: number;
  stock: number;
  category: string;
}

/**
 * Datos modificables de un producto. La regla que exige al menos un campo y
 * rechaza propiedades desconocidas se aplica en el validador de aplicación.
 */
export interface UpdateProductInput {
  name?: string;
  price?: number;
  stock?: number;
  category?: string;
}

export type CreateProductDTO = CreateProductInput;
export type UpdateProductDTO = UpdateProductInput;
export type CreateProductRequest = CreateProductInput;
export type UpdateProductRequest = UpdateProductInput;

export const PRODUCT_INPUT_FIELDS = [
  'name',
  'price',
  'stock',
  'category',
] as const;

export type ProductInputField = (typeof PRODUCT_INPUT_FIELDS)[number];

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

/**
 * Verifica únicamente la forma del cuerpo recibido. No sustituye la validación
 * semántica de precios, stocks, cadenas vacías o campos adicionales.
 */
export function isCreateProductInput(
  value: unknown,
): value is CreateProductInput {
  if (!isRecord(value)) {
    return false;
  }

  return (
    typeof value.name === 'string' &&
    typeof value.price === 'number' &&
    typeof value.stock === 'number' &&
    typeof value.category === 'string'
  );
}

/**
 * Una actualización debe contener al menos una propiedad modificable y solo
 * puede incluir name, price, stock o category con el tipo esperado.
 */
export function isUpdateProductInput(
  value: unknown,
): value is UpdateProductInput {
  if (!isRecord(value)) {
    return false;
  }

  const entries = Object.entries(value);

  if (entries.length === 0) {
    return false;
  }

  return entries.every(([field, fieldValue]) => {
    switch (field) {
      case 'name':
      case 'category':
        return typeof fieldValue === 'string';
      case 'price':
      case 'stock':
        return typeof fieldValue === 'number';
      default:
        return false;
    }
  });
}