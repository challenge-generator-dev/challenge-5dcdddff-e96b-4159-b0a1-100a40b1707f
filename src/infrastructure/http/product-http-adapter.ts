// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { Router } from 'express';
import type { NextFunction, Request, Response } from 'express';
import type { ProductCrudPort } from '../../application/ports/product-crud-port';
import type {
  CreateProductInput,
  UpdateProductInput,
} from '../../application/dto/product-inputs';
import type { Product } from '../../domain/models/product';

type AsyncProductHandler = (
  request: Request,
  response: Response,
  next: NextFunction,
) => Promise<void>;

/**
 * Adaptador HTTP delgado: traduce el contrato REST al puerto de aplicación.
 * Las reglas de negocio y la persistencia permanecen fuera de esta capa.
 */
export class ProductHttpAdapter {
  private readonly useCases: ProductCrudPort;

  constructor(useCases: ProductCrudPort) {
    this.useCases = useCases;
  }

  buildRouter(): Router {
    const router = Router();

    router.post('/', this.asyncHandler((request, response, next) => this.create(request, response, next)));
    router.get('/', this.asyncHandler((request, response, next) => this.list(request, response, next)));
    router.get('/:id', this.asyncHandler((request, response, next) => this.getById(request, response, next)));
    router.put('/:id', this.asyncHandler((request, response, next) => this.update(request, response, next)));
    router.patch('/:id', this.asyncHandler((request, response, next) => this.update(request, response, next)));
    router.delete('/:id', this.asyncHandler((request, response, next) => this.remove(request, response, next)));

    return router;
  }

  async create(
    request: Request,
    response: Response,
    next: NextFunction,
  ): Promise<void> {
    throw new Error('TODO(reto): create');
  }

  async list(
    _request: Request,
    response: Response,
    next: NextFunction,
  ): Promise<void> {
    throw new Error('TODO(reto): list');
  }

  async getById(
    request: Request,
    response: Response,
    next: NextFunction,
  ): Promise<void> {
    throw new Error('TODO(reto): getById');
  }

  async update(
    request: Request,
    response: Response,
    next: NextFunction,
  ): Promise<void> {
    throw new Error('TODO(reto): update');
  }

  async remove(
    request: Request,
    response: Response,
    next: NextFunction,
  ): Promise<void> {
    throw new Error('TODO(reto): remove');
  }

  private invokeDelete(id: string): Promise<void> {
    throw new Error('TODO(reto): invokeDelete');
  }

  private asyncHandler(handler: AsyncProductHandler): any {
    throw new Error('TODO(reto): asyncHandler');
  }
}

export type ProductHttpPort = ProductHttpAdapter;
export type ProductHttpHandlers = Pick<
  ProductHttpAdapter,
  'create' | 'list' | 'getById' | 'update' | 'remove'
>;
export type ProductResponse = Product;

export function createProductRouter(useCases: ProductCrudPort): Router {
  throw new Error('TODO(reto): createProductRouter');
}