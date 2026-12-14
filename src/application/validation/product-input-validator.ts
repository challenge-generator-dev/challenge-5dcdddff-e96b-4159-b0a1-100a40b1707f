// TODO(reto): archivo stubbeado; implementa los cuerpos.
import type {
  CreateProductInput,
  UpdateProductInput,
} from '../dto/product-inputs';
import { PRODUCT_INPUT_FIELDS } from '../dto/product-inputs';
import { ValidationError } from '../../domain/errors/validation-error';
import type { ProductValidation } from '../ports/product-validation-port';

type FieldErrors = Record<string, string>;

/**
 * Valida y normaliza las entradas antes de que lleguen a los casos de uso.
 * No conoce HTTP ni persistencia: solo protege las invariantes del catálogo.
 */
export class ProductInputValidator implements ProductValidation {
  validateCreate(input: unknown): CreateProductInput {
    throw new Error('TODO(reto): validateCreate');
  }

  validateUpdate(productId: string, input: unknown): UpdateProductInput {
    throw new Error('TODO(reto): validateUpdate');
  }

  validateId(productId: string): string {
    throw new Error('TODO(reto): validateId');
  }

  private requiredText(
    value: unknown,
    field: string,
    label: string,
    errors: FieldErrors,
  ): string | undefined {
    throw new Error('TODO(reto): requiredText');
  }

  private optionalText(
    value: unknown,
    field: string,
    label: string,
    errors: FieldErrors,
  ): string | undefined {
    throw new Error('TODO(reto): optionalText');
  }

  private requiredNonNegativeNumber(
    value: unknown,
    field: string,
    label: string,
    errors: FieldErrors,
    integer: boolean,
  ): number | undefined {
    throw new Error('TODO(reto): requiredNonNegativeNumber');
  }

  private optionalNonNegativeNumber(
    value: unknown,
    field: string,
    label: string,
    errors: FieldErrors,
    integer: boolean,
  ): number | undefined {
    throw new Error('TODO(reto): optionalNonNegativeNumber');
  }

  private isRecord(value: unknown): value is Record<string, unknown> {
    throw new Error('TODO(reto): isRecord');
  }

  private throwIfInvalid(errors: FieldErrors, message: string): void {
    throw new Error('TODO(reto): throwIfInvalid');
  }
}

export const productInputValidator = new ProductInputValidator();
export const validateCreateProductInput = (
  input: unknown,
): CreateProductInput => productInputValidator.validateCreate(input);
export const validateUpdateProductInput = (
  productId: string,
  input: unknown,
): UpdateProductInput => productInputValidator.validateUpdate(productId, input);
export const validateProductId = (productId: string): string =>
  productInputValidator.validateId(productId);