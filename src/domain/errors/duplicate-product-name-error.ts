/**
 * Error de dominio que expresa la violación de la regla de nombres únicos.
 *
 * La causa original se conserva para diagnóstico del lado servidor cuando el
 * adaptador detecta que falló la reserva atómica del nombre. Esa causa no debe
 * copiarse directamente en la respuesta HTTP.
 */
export class DuplicateProductNameError extends Error {
  readonly code = 'DUPLICATE_PRODUCT_NAME';
  readonly statusCode = 409;
  readonly productName?: string;
  readonly normalizedProductName?: string;

  constructor(productName: string, cause?: unknown);
  constructor(cause?: unknown);
  constructor(productNameOrCause?: unknown, cause?: unknown) {
    const hasProductName = typeof productNameOrCause === 'string';
    const productName = hasProductName
      ? (productNameOrCause as string)
      : undefined;
    const resolvedCause = hasProductName ? cause : productNameOrCause;

    const normalizedName = productName?.trim().toLowerCase();
    const message =
      normalizedName && normalizedName.length > 0
        ? `A product named "${productName}" already exists.`
        : 'A product with the same name already exists.';

    super(
      message,
      resolvedCause === undefined ? undefined : { cause: resolvedCause },
    );

    this.name = 'DuplicateProductNameError';
    this.productName = productName;
    this.normalizedProductName =
      normalizedName && normalizedName.length > 0
        ? normalizedName
        : undefined;

    Object.setPrototypeOf(this, new.target.prototype);
  }
}