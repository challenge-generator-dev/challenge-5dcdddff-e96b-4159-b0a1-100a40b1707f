import type { NextFunction, Request, Response } from 'express';

import { DuplicateProductNameError } from '../../domain/errors/duplicate-product-name-error';
import { ProductNotFoundError } from '../../domain/errors/product-not-found-error';
import { ValidationError } from '../../domain/errors/validation-error';

export interface HttpErrorPayload {
  code: string;
  message: string;
  details?: unknown;
}

export interface HttpErrorResponse {
  error: HttpErrorPayload;
}

function readErrorCode(error: Error, fallbackCode: string): string {
  const candidateCode = (error as Error & { code?: unknown }).code;

  return typeof candidateCode === 'string' && candidateCode.trim() !== ''
    ? candidateCode
    : fallbackCode;
}

function readErrorMessage(error: Error, fallbackMessage: string): string {
  return error.message.trim() !== '' ? error.message : fallbackMessage;
}

function isMalformedJsonError(error: unknown): boolean {
  if (!(error instanceof SyntaxError)) {
    return false;
  }

  const parserError = error as SyntaxError & {
    status?: unknown;
    statusCode?: unknown;
    type?: unknown;
  };

  return (
    parserError.type === 'entity.parse.failed' ||
    parserError.status === 400 ||
    parserError.statusCode === 400
  );
}

function sendError(
  response: Response,
  statusCode: number,
  code: string,
  message: string,
  details?: unknown,
): void {
  const responseBody: HttpErrorResponse = {
    error: {
      code,
      message,
      ...(details === undefined ? {} : { details }),
    },
  };

  response.status(statusCode).json(responseBody);
}

/**
 * Middleware terminal de Express. Los errores esperados se traducen a un
 * contrato HTTP estable; los fallos inesperados se registran en el servidor
 * sin devolver stack traces, nombres de tabla ni detalles del SDK.
 */
export function errorHandler(
  error: unknown,
  request: Request,
  response: Response,
  next: NextFunction,
): void {
  if (response.headersSent) {
    next(error);
    return;
  }

  if (error instanceof ValidationError) {
    sendError(
      response,
      400,
      readErrorCode(error, 'VALIDATION_ERROR'),
      readErrorMessage(error, 'The request contains invalid data.'),
      error.details,
    );
    return;
  }

  if (error instanceof ProductNotFoundError) {
    sendError(
      response,
      404,
      readErrorCode(error, 'PRODUCT_NOT_FOUND'),
      readErrorMessage(error, 'The requested product was not found.'),
    );
    return;
  }

  if (error instanceof DuplicateProductNameError) {
    sendError(
      response,
      409,
      readErrorCode(error, 'DUPLICATE_PRODUCT_NAME'),
      readErrorMessage(error, 'A product with the same name already exists.'),
    );
    return;
  }

  if (isMalformedJsonError(error)) {
    sendError(
      response,
      400,
      'INVALID_JSON',
      'The request body contains malformed JSON.',
    );
    return;
  }

  console.error('[http] unhandled request error', {
    method: request.method,
    path: request.originalUrl,
    error,
  });

  sendError(
    response,
    500,
    'INTERNAL_SERVER_ERROR',
    'An unexpected error occurred.',
  );
}

/**
 * Respuesta uniforme para rutas que no forman parte del contrato HTTP.
 */
export function notFoundHandler(request: Request, response: Response): void {
  sendError(
    response,
    404,
    'ROUTE_NOT_FOUND',
    `Route ${request.method} ${request.originalUrl} was not found.`,
  );
}

export const errorHandlerMiddleware = errorHandler;
export const errorMiddleware = errorHandler;
export const routeNotFoundHandler = notFoundHandler;

export default errorHandler;