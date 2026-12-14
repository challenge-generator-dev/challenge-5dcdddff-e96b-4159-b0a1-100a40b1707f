/** Describe un problema concreto asociado a un campo de entrada. */
export interface ValidationIssue {
  field: string;
  message: string;
}

export type ValidationFieldErrors = Record<string, string | string[]>;

export type ValidationErrorDetails =
  | readonly ValidationIssue[]
  | ValidationFieldErrors;

/**
 * Error de negocio para entradas que no cumplen el contrato del caso de uso.
 *
 * Conserva un mensaje seguro para el cliente y detalles estructurados por
 * campo. No expone stack traces ni información de infraestructura; el
 * middleware HTTP decide cómo serializar estos datos.
 */
export class ValidationError extends Error {
  readonly code = 'VALIDATION_ERROR';
  readonly statusCode = 400;
  readonly details: ValidationErrorDetails;

  constructor(
    message: string,
    details: ValidationErrorDetails = [],
    cause?: unknown,
  ) {
    super(message, cause === undefined ? undefined : { cause });

    this.name = 'ValidationError';
    this.details = details;

    Object.setPrototypeOf(this, new.target.prototype);
  }

  /**
   * Devuelve siempre un mapa campo -> mensajes para facilitar respuestas HTTP
   * homogéneas, tanto si el error se creó con issues como con un mapa.
   */
  get fieldErrors(): Record<string, string[]> {
    const fields: Record<string, string[]> = {};

    if (Array.isArray(this.details)) {
      for (const issue of this.details as readonly ValidationIssue[]) {
        const currentMessages = fields[issue.field] ?? [];
        currentMessages.push(issue.message);
        fields[issue.field] = currentMessages;
      }

      return fields;
    }

    for (const [field, value] of Object.entries(
      this.details as ValidationFieldErrors,
    )) {
      fields[field] = typeof value === 'string' ? [value] : [...value];
    }

    return fields;
  }

  static fromFieldErrors(
    fieldErrors: ValidationFieldErrors,
    message = 'The request contains invalid fields.',
  ): ValidationError {
    return new ValidationError(message, fieldErrors);
  }
}