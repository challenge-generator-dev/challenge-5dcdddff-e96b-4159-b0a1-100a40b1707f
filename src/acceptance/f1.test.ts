import { ValidationError } from '../domain/errors/validation-error';
import type { Product } from '../domain/models/product';
import type {
  CreateProductInput,
  UpdateProductInput,
} from '../application/dto/product-inputs';
import type { ProductCrudPort } from '../application/ports/product-crud-port';
import { ProductInputValidator } from '../application/validation/product-input-validator';
import { ProductHttpAdapter } from '../infrastructure/http/product-http-adapter';

function product(): Product {
  return {
    id: 'product-1',
    name: 'Teclado mecánico',
    price: 120.5,
    stock: 8,
    category: 'Periféricos',
    createdAt: '2026-01-01T00:00:00.000Z',
    updatedAt: '2026-01-01T00:00:00.000Z',
  };
}

function validCreateInput(): CreateProductInput {
  return {
    name: '  Teclado mecánico  ',
    price: 120.5,
    stock: 8,
    category: '  Periféricos  ',
  };
}

describe('ProductInputValidator — fase f1', () => {
  const validator = new ProductInputValidator();

  it('accepts-valid-create-input', () => {
    const result = validator.validateCreate(validCreateInput());

    expect(result).toEqual({
      name: 'Teclado mecánico',
      price: 120.5,
      stock: 8,
      category: 'Periféricos',
    });
  });

  it('accepts-valid-partial-update', () => {
    const result = validator.validateUpdate('product-1', {
      name: '  Teclado inalámbrico  ',
      price: 149.9,
      stock: 3,
      category: '  Accesorios  ',
    });

    expect(result).toEqual({
      name: 'Teclado inalámbrico',
      price: 149.9,
      stock: 3,
      category: 'Accesorios',
    });
  });

  it('rejects-invalid-create-input', () => {
    expect(() => validator.validateCreate({ ...validCreateInput(), name: '   ' })).toThrow(
      ValidationError,
    );
    expect(() => validator.validateCreate({ ...validCreateInput(), price: -0.01 })).toThrow(
      ValidationError,
    );
  });

  it('rejects-empty-update-or-invalid-id', () => {
    expect(() => validator.validateUpdate('product-1', {})).toThrow(ValidationError);
    expect(() => validator.validateUpdate('   ', { price: 10 })).toThrow(ValidationError);
    expect(() => validator.validateId('   ')).toThrow(ValidationError);
  });
});

describe('ProductHttpAdapter — fase f1', () => {
  function createPortDouble(): ProductCrudPort & {
    create: jest.Mock<Promise<Product>, [CreateProductInput]>;
    list: jest.Mock<Promise<Product[]>, []>;
    getById: jest.Mock<Promise<Product>, [string]>;
    update: jest.Mock<Promise<Product>, [string, UpdateProductInput]>;
    delete: jest.Mock<Promise<void>, [string]>;
    remove: jest.Mock<Promise<void>, [string]>;
  } {
    const created = product();
    return {
      create: jest.fn().mockResolvedValue(created),
      list: jest.fn().mockResolvedValue([created]),
      getById: jest.fn().mockResolvedValue(created),
      update: jest.fn().mockResolvedValue(created),
      delete: jest.fn().mockResolvedValue(undefined),
      remove: jest.fn().mockResolvedValue(undefined),
    } as unknown as ProductCrudPort & {
      create: jest.Mock<Promise<Product>, [CreateProductInput]>;
      list: jest.Mock<Promise<Product[]>, []>;
      getById: jest.Mock<Promise<Product>, [string]>;
      update: jest.Mock<Promise<Product>, [string, UpdateProductInput]>;
      delete: jest.Mock<Promise<void>, [string]>;
      remove: jest.Mock<Promise<void>, [string]>;
    };
  }

  function responseDouble() {
    const response = {
      status: jest.fn(),
      json: jest.fn(),
      send: jest.fn(),
    };
    response.status.mockReturnValue(response);
    response.json.mockReturnValue(response);
    response.send.mockReturnValue(response);
    return response;
  }

  it('crud-routes-are-registered', () => {
    const adapter = new ProductHttpAdapter(createPortDouble());
    const router = adapter.buildRouter();
    const stack = (
      router as unknown as {
        stack: Array<{ route?: { path: string; methods: Record<string, boolean> } }>;
      }
    ).stack;
    const routes = stack
      .filter((layer) => layer.route)
      .map((layer) => ({
        path: layer.route!.path,
        methods: layer.route!.methods,
      }));

    expect(routes).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ path: '/', methods: expect.objectContaining({ post: true, get: true }) }),
        expect.objectContaining({ path: '/:id', methods: expect.objectContaining({ get: true, put: true, patch: true, delete: true }) }),
      ]),
    );
  });

  it('create-handler-delegates-to-port', async () => {
    const port = createPortDouble();
    const adapter = new ProductHttpAdapter(port);
    const request = { body: validCreateInput() };
    const response = responseDouble();
    const next = jest.fn();

    await adapter.create(request as never, response as never, next);

    expect(port.create).toHaveBeenCalledTimes(1);
    expect(port.create).toHaveBeenCalledWith(request.body);
    expect(response.status).toHaveBeenCalledWith(201);
    expect(response.json).toHaveBeenCalledWith(product());
    expect(next).not.toHaveBeenCalled();
  });
});