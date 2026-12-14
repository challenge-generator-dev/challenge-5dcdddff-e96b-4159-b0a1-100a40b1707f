/**
 * Representa un producto del catálogo tal como lo entiende el dominio.
 *
 * El modelo no conoce Express, DynamoDB ni detalles de transporte. Las fechas
 * se conservan como cadenas ISO para que el contrato HTTP y la persistencia
 * compartan una representación estable.
 */
export interface Product {
  id: string;
  name: string;
  price: number;
  stock: number;
  category: string;
  createdAt: string;
  updatedAt: string;
}

export type ProductProps = Product;
export type ProductSnapshot = Readonly<Product>;

/** Valor usado por el adaptador de persistencia para distinguir productos. */
export const PRODUCT_ENTITY_TYPE = 'PRODUCT' as const;

/**
 * Normaliza el nombre para aplicar la regla de unicidad sin distinguir
 * mayúsculas, minúsculas ni espacios sobrantes.
 */
export function normalizeProductName(name: string): string {
  return name.trim().toLowerCase();
}

/**
 * Construye una copia con exactamente los campos públicos del producto.
 * Resulta útil al leer ítems que contienen metadatos adicionales de DynamoDB.
 */
export function toProductSnapshot(product: Product): Product {
  return {
    id: product.id,
    name: product.name,
    price: product.price,
    stock: product.stock,
    category: product.category,
    createdAt: product.createdAt,
    updatedAt: product.updatedAt,
  };
}

/**
 * Comprobación estructural para datos provenientes de una fuente externa.
 * Las reglas de negocio —precios no negativos, textos no vacíos, etc.— se
 * validan en la capa de aplicación antes de construir el producto.
 */
export function isProduct(value: unknown): value is Product {
  if (typeof value !== 'object' || value === null) {
    return false;
  }

  const candidate = value as Record<string, unknown>;

  return (
    typeof candidate.id === 'string' &&
    typeof candidate.name === 'string' &&
    typeof candidate.price === 'number' &&
    typeof candidate.stock === 'number' &&
    typeof candidate.category === 'string' &&
    typeof candidate.createdAt === 'string' &&
    typeof candidate.updatedAt === 'string'
  );
}