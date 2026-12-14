// TODO(reto): archivo stubbeado; implementa los cuerpos.
import {
  GetCommand,
  ScanCommand,
  TransactWriteCommand,
  type DynamoDBDocumentClient,
  type ScanCommandInput,
  type TransactWriteCommandInput,
} from '@aws-sdk/lib-dynamodb';

import { DuplicateProductNameError } from '../../../domain/errors/duplicate-product-name-error';
import { ProductNotFoundError } from '../../../domain/errors/product-not-found-error';
import {
  PRODUCT_ENTITY_TYPE,
  isProduct,
  normalizeProductName,
  toProductSnapshot,
  type Product,
} from '../../../domain/models/product';
import type { ProductRepository } from '../../../domain/ports/product-repository';
import type { ProductItem } from './product-item';

type TransactItem = NonNullable<
  TransactWriteCommandInput['TransactItems']
>[number];

const PRODUCT_NAME_PREFIX = 'PRODUCT_NAME#';
const CONDITIONAL_CHECK_FAILED = 'ConditionalCheckFailed';

/**
 * Adaptador de salida que guarda productos y reservas de nombre en una única
 * tabla. Las escrituras relacionadas se ejecutan en una transacción para que
 * la unicidad del nombre no dependa de una comprobación previa no atómica.
 */
export class DynamoProductRepository implements ProductRepository {
  constructor(
    private readonly client: DynamoDBDocumentClient,
    private readonly tableName: string,
  ) {}

  create(product: Product): Promise<Product>;
  create(product: Product): Promise<void>;
  async create(product: Product): Promise<Product | void> {
    throw new Error('TODO(reto): create');
  }

  async findById(productId: string): Promise<Product | null> {
    throw new Error('TODO(reto): findById');
  }

  async list(): Promise<Product[]> {
    throw new Error('TODO(reto): list');
  }

  update(product: Product): Promise<Product>;
  update(product: Product): Promise<void>;
  async update(product: Product): Promise<Product | void> {
    throw new Error('TODO(reto): update');
  }

  async delete(productId: string): Promise<void> {
    throw new Error('TODO(reto): delete');
  }

  private toProductItem(product: Product): ProductItem {
    throw new Error('TODO(reto): toProductItem');
  }

  private toProduct(item: ProductItem): Product | null {
    throw new Error('TODO(reto): toProduct');
  }

  private toNameReservationItem(product: Product): Record<string, unknown> {
    throw new Error('TODO(reto): toNameReservationItem');
  }

  private reservationIdForName(name: string): string {
    throw new Error('TODO(reto): reservationIdForName');
  }

  private throwCreateFailure(error: unknown, product: Product): never {
    throw new Error('TODO(reto): throwCreateFailure');
  }

  private throwUpdateFailure(
    error: unknown,
    product: Product,
    reservationFailureIndex: number,
  ): never {
    throw new Error('TODO(reto): throwUpdateFailure');
  }

  private hasConditionalFailureAt(error: unknown, index: number): boolean {
    throw new Error('TODO(reto): hasConditionalFailureAt');
  }
}