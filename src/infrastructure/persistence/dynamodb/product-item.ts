import {
  PRODUCT_ENTITY_TYPE,
  normalizeProductName,
  type Product,
} from '../../../domain/models/product';

/**
 * Forma persistida de un producto dentro de la tabla de DynamoDB.
 *
 * La clave de partición es `id`. Los productos guardan su UUID y las reservas
 * de nombre usan su propia clave determinista, por eso el ítem incluye
 * `entityType` para distinguirlos y `normalizedName` para sostener la regla de
 * unicidad sin distinguir mayúsculas ni espacios sobrantes.
 *
 * La firma de índice admite atributos adicionales que DynamoDB pueda devolver;
 * el mapeo hacia el dominio siempre proyecta únicamente los campos públicos.
 */
export interface ProductItem {
  id: string;
  entityType: typeof PRODUCT_ENTITY_TYPE;
  normalizedName: string;
  name: string;
  price: number;
  stock: number;
  category: string;
  createdAt: string;
  updatedAt: string;
  [attribute: string]: unknown;
}

export type ProductItemRecord = ProductItem;

/**
 * Convierte la entidad de dominio en el ítem que se escribe en DynamoDB.
 * Los metadatos de persistencia se calculan aquí para que el repositorio no
 * duplique la regla de normalización del nombre.
 */
export function toProductItem(product: Product): ProductItem {
  return {
    id: product.id,
    entityType: PRODUCT_ENTITY_TYPE,
    normalizedName: normalizeProductName(product.name),
    name: product.name,
    price: product.price,
    stock: product.stock,
    category: product.category,
    createdAt: product.createdAt,
    updatedAt: product.updatedAt,
  };
}

/**
 * Verificación estructural de datos leídos desde DynamoDB. Rechaza ítems que
 * no sean productos del catálogo, como las reservas de nombre, antes de
 * intentar construir una entidad de dominio.
 */
export function isProductItem(value: unknown): value is ProductItem {
  if (typeof value !== 'object' || value === null) {
    return false;
  }

  const candidate = value as Record<string, unknown>;

  return (
    typeof candidate.id === 'string' &&
    candidate.entityType === PRODUCT_ENTITY_TYPE &&
    typeof candidate.normalizedName === 'string' &&
    typeof candidate.name === 'string' &&
    typeof candidate.price === 'number' &&
    typeof candidate.stock === 'number' &&
    typeof candidate.category === 'string' &&
    typeof candidate.createdAt === 'string' &&
    typeof candidate.updatedAt === 'string'
  );
}

/**
 * Proyecta un ítem persistido al modelo de dominio. Devuelve null cuando el
 * valor no tiene la forma de un producto, de modo que el repositorio pueda
 * ignorar registros técnicos sin lanzar errores de mapeo.
 */
export function toDomainProduct(value: unknown): Product | null {
  if (!isProductItem(value)) {
    return null;
  }

  return {
    id: value.id,
    name: value.name,
    price: value.price,
    stock: value.stock,
    category: value.category,
    createdAt: value.createdAt,
    updatedAt: value.updatedAt,
  };
}

/** Alias de lectura para adaptadores que nombran la conversión item -> Product. */
export const toProductFromItem = toDomainProduct;