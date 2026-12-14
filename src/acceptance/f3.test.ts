import type {
  CreateProductInput,
  UpdateProductInput,
} from '../application/dto/product-inputs';
import type { IdGenerator } from '../application/ports/id-generator-port';
import type { ProductValidation } from '../application/ports/product-validation-port';
import { ProductService } from '../application/services/product-service';
import { ProductNotFoundError } from '../domain/errors/product-not-found-error';
import { ValidationError } from '../domain/errors/validation-error';
import type { Product } from '../domain/models/product';
import type { ProductRepository } from '../domain/ports/product-repository';

const GENERATED_ID = '7c9e6679-7425-40de-944b-e07fc1f90ae7';
const PRODUCT_ID = 'product-123';
const MISSING_PRODUCT_ID = 'missing-product';
const FIXED_DATE = new Date('2025-02-10T14:30:00.000Z');
const FIXED_TIMESTAMP = FIXED_DATE.toISOString();

const VALID_CREATE_INPUT: CreateProductInput = {
  name: 'Wireless mouse',
  price: 25.5,
  stock: 10,
  category: 'peripherals',
};

const DEFAULT_CHANGES: UpdateProductInput = {
  price: 29.99,
};

const EXISTING_PRODUCT: Product = {
  id: PRODUCT_ID,
  name: 'Mechanical keyboard',
  price: 120,
  stock: 8,
  category: 'peripherals',
  createdAt: '2025-01-01T08:00:00.000Z',
  updatedAt: '2025-01-01T08:00:00.000Z',
};

interface TestContext {
  service: ProductService;
  repository: jest.Mocked<ProductRepository>;
  validator: jest.Mocked<ProductValidation>;
  idGeneratorOperation: jest.Mock<string, []>;
}

function createTestContext(): TestContext {
  const repository: jest.Mocked<ProductRepository> = {
    create: jest.fn(),
    findById: jest.fn(),
    list: jest.fn(),
    update: jest.fn(),
    delete: jest.fn(),
  };

  const validator: jest.Mocked<ProductValidation> = {
    validateCreate: jest.fn(),
    validateUpdate: jest.fn(),
    validateId: jest.fn(),
  };

  const idGeneratorOperation = jest.fn<string, []>(() => GENERATED_ID);
  const idGenerator = {
    generate: idGeneratorOperation,
    generateId: idGeneratorOperation,
    nextId: idGeneratorOperation,
  } as unknown as IdGenerator;

  validator.validateCreate.mockReturnValue(VALID_CREATE_INPUT);
  validator.validateUpdate.mockReturnValue(DEFAULT_CHANGES);
  validator.validateId.mockImplementation((productId: string) => productId);

  return {
    service: new ProductService(repository, validator, idGenerator),
    repository,
    validator,
    idGeneratorOperation,
  };
}

describe('ProductService', () => {
  beforeEach(() => {
    jest.useFakeTimers();
    jest.setSystemTime(FIXED_DATE);
  });

  afterEach(() => {
    jest.useRealTimers();
    jest.clearAllMocks();
  });

  it('create-valid-product', async () => {
    const {
      service,
      repository,
      validator,
      idGeneratorOperation,
    } = createTestContext();
    const rawInput = {
      name: 'Wireless mouse',
      price: 25.5,
      stock: 10,
      category: 'peripherals',
    };
    repository.create.mockResolvedValue(undefined);

    const result = await service.create(rawInput);

    const expectedProduct: Product = {
      id: GENERATED_ID,
      ...VALID_CREATE_INPUT,
      createdAt: FIXED_TIMESTAMP,
      updatedAt: FIXED_TIMESTAMP,
    };

    expect(validator.validateCreate).toHaveBeenCalledTimes(1);
    expect(validator.validateCreate).toHaveBeenCalledWith(rawInput);
    expect(idGeneratorOperation).toHaveBeenCalledTimes(1);
    expect(repository.create).toHaveBeenCalledTimes(1);
    expect(repository.create).toHaveBeenCalledWith(expectedProduct);
    expect(result).toEqual(expectedProduct);
  });

  it('list-products', async () => {
    const { service, repository } = createTestContext();
    const products: Product[] = [
      EXISTING_PRODUCT,
      {
        id: 'product-456',
        name: 'USB-C hub',
        price: 45,
        stock: 15,
        category: 'accessories',
        createdAt: '2025-01-02T09:00:00.000Z',
        updatedAt: '2025-01-02T09:00:00.000Z',
      },
    ];
    repository.list.mockResolvedValue(products);

    const result = await service.list();

    expect(repository.list).toHaveBeenCalledTimes(1);
    expect(result).toBe(products);
    expect(result).toHaveLength(2);
  });

  it('get-existing-product', async () => {
    const { service, repository, validator } = createTestContext();
    repository.findById.mockResolvedValue(EXISTING_PRODUCT);

    const result = await service.getById(PRODUCT_ID);

    expect(validator.validateId).toHaveBeenCalledWith(PRODUCT_ID);
    expect(repository.findById).toHaveBeenCalledTimes(1);
    expect(repository.findById).toHaveBeenCalledWith(PRODUCT_ID);
    expect(result).toBe(EXISTING_PRODUCT);
  });

  it('update-existing-product', async () => {
    const { service, repository, validator } = createTestContext();
    const rawUpdate = {
      price: 99.75,
      stock: 4,
    };
    const changes: UpdateProductInput = {
      price: 99.75,
      stock: 4,
    };
    validator.validateUpdate.mockReturnValue(changes);
    repository.findById.mockResolvedValue(EXISTING_PRODUCT);
    repository.update.mockResolvedValue(undefined);

    const result = await service.update(PRODUCT_ID, rawUpdate);

    const expectedProduct: Product = {
      ...EXISTING_PRODUCT,
      ...changes,
      updatedAt: FIXED_TIMESTAMP,
    };

    expect(validator.validateUpdate).toHaveBeenCalledWith(
      PRODUCT_ID,
      rawUpdate,
    );
    expect(repository.findById).toHaveBeenCalledWith(PRODUCT_ID);
    expect(repository.update).toHaveBeenCalledTimes(1);
    expect(repository.update).toHaveBeenCalledWith(expectedProduct);
    expect(result).toEqual(expectedProduct);
    expect(result.createdAt).toBe(EXISTING_PRODUCT.createdAt);
  });

  it('delete-existing-product', async () => {
    const { service, repository } = createTestContext();
    repository.findById.mockResolvedValue(EXISTING_PRODUCT);
    repository.delete.mockResolvedValue(undefined);

    await expect(service.delete(PRODUCT_ID)).resolves.toBeUndefined();

    expect(repository.findById).toHaveBeenCalledWith(PRODUCT_ID);
    expect(repository.delete).toHaveBeenCalledTimes(1);
    expect(repository.delete).toHaveBeenCalledWith(PRODUCT_ID);
  });

  it('missing-product-is-an-error', async () => {
    const { service, repository, validator } = createTestContext();
    validator.validateUpdate.mockReturnValue({ price: 80 });
    repository.findById.mockResolvedValue(null);

    await expect(service.getById(MISSING_PRODUCT_ID)).rejects.toBeInstanceOf(
      ProductNotFoundError,
    );
    await expect(
      service.update(MISSING_PRODUCT_ID, { price: 80 }),
    ).rejects.toBeInstanceOf(ProductNotFoundError);
    await expect(service.delete(MISSING_PRODUCT_ID)).rejects.toBeInstanceOf(
      ProductNotFoundError,
    );

    expect(repository.findById).toHaveBeenCalledTimes(3);
    expect(repository.create).not.toHaveBeenCalled();
    expect(repository.update).not.toHaveBeenCalled();
    expect(repository.delete).not.toHaveBeenCalled();
  });

  it('invalid-input-stops-persistence', async () => {
    const {
      service,
      repository,
      validator,
      idGeneratorOperation,
    } = createTestContext();
    const validationError = new ValidationError(
      'The product input is invalid.',
    );
    validator.validateCreate.mockImplementation(() => {
      throw validationError;
    });
    validator.validateUpdate.mockImplementation(() => {
      throw validationError;
    });

    await expect(service.create({ name: '' })).rejects.toBe(validationError);
    await expect(
      service.update(PRODUCT_ID, { price: -1 }),
    ).rejects.toBe(validationError);

    expect(idGeneratorOperation).not.toHaveBeenCalled();
    expect(repository.create).not.toHaveBeenCalled();
    expect(repository.findById).not.toHaveBeenCalled();
    expect(repository.update).not.toHaveBeenCalled();
    expect(repository.delete).not.toHaveBeenCalled();
  });

  it('repository-failure-propagates', async () => {
    const { service, repository } = createTestContext();
    const persistenceError = new Error('DynamoDB is unavailable');
    repository.create.mockRejectedValue(persistenceError);

    await expect(service.create(VALID_CREATE_INPUT)).rejects.toBe(
      persistenceError,
    );

    expect(repository.create).toHaveBeenCalledTimes(1);
  });
});