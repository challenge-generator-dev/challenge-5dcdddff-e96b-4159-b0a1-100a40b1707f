// TODO(reto): archivo stubbeado; implementa los cuerpos.
import type {
  CreateProductInput,
  UpdateProductInput,
} from '../dto/product-inputs';
import type { IdGenerator } from '../ports/id-generator-port';
import type { ProductCrudPort } from '../ports/product-crud-port';
import type { ProductValidation } from '../ports/product-validation-port';
import { ProductNotFoundError } from '../../domain/errors/product-not-found-error';
import type { Product } from '../../domain/models/product';
import type { ProductRepository } from '../../domain/ports/product-repository';

/**
 * Coordina los casos de uso del catálogo sin conocer HTTP ni el mecanismo de
 * persistencia. Todas las dependencias externas llegan por constructor como
 * puertos, lo que permite comprobar el comportamiento con dobles.
 */
export class ProductService implements ProductCrudPort {
  constructor(
    private readonly repository: ProductRepository,
    private readonly validator: ProductValidation,
    private readonly idGenerator: IdGenerator,
  ) {}

  async create(input: unknown): Promise<Product> {
    throw new Error('TODO(reto): create');
  }

  async list(): Promise<Product[]> {
    throw new Error('TODO(reto): list');
  }

  async getById(productId: string): Promise<Product> {
    throw new Error('TODO(reto): getById');
  }

  async update(productId: string, input: unknown): Promise<Product> {
    throw new Error('TODO(reto): update');
  }

  async delete(productId: string): Promise<void> {
    throw new Error('TODO(reto): delete');
  }

  private async generateProductId(): Promise<string> {
    throw new Error('TODO(reto): generateProductId');
  }
}