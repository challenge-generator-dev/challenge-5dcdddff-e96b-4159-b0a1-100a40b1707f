/**
 * Se produce cuando una consulta, actualización o eliminación se dirige a un
 * identificador que no tiene un producto asociado.
 *
 * El adaptador HTTP puede traducirlo a 404 sin inspeccionar mensajes ni
 * conocer excepciones de DynamoDB.
 */
export class ProductNotFoundError extends Error {
  readonly code = 'PRODUCT_NOT_FOUND';
  readonly statusCode = 404;
  readonly productId: string;

  constructor(productId: string, cause?: unknown) {
    const safeProductId = productId.trim();
    const message =
      safeProductId.length > 0
        ? `Product with id "${productId}" was not found.`
        : 'The requested product was not found.';

    super(message, cause === undefined ? undefined : { cause });

    this.name = 'ProductNotFoundError';
    this.productId = productId;

    Object.setPrototypeOf(this, new.target.prototype);
  }

  static forId(productId: string, cause?: unknown): ProductNotFoundError {
    return new ProductNotFoundError(productId, cause);
  }
}