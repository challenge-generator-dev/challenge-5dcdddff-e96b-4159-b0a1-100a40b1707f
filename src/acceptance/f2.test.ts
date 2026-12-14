import {
  ConditionalCheckFailedException,
  TransactionCanceledException,
} from '@aws-sdk/client-dynamodb';
import {
  GetCommand,
  ScanCommand,
  TransactWriteCommand,
  type DynamoDBDocumentClient,
} from '@aws-sdk/lib-dynamodb';

import { DuplicateProductNameError } from '../domain/errors/duplicate-product-name-error';
import { ProductNotFoundError } from '../domain/errors/product-not-found-error';
import type { Product } from '../domain/models/product';
import { DynamoProductRepository } from '../infrastructure/persistence/dynamodb/dynamo-product-repository';

const TABLE_NAME = 'products-test';

function buildProduct(overrides: Partial<Product> = {}): Product {
  return {
    id: '4e0df4d9-0c25-4a3f-a13d-35a7f21e7ef5',
    name: 'Teclado mecánico',
    price: 89.9,
    stock: 12,
    category: 'periféricos',
    createdAt: '2026-01-10T10:00:00.000Z',
    updatedAt: '2026-01-10T10:00:00.000Z',
    ...overrides,
  };
}

function storedItemFor(product: Product): Record<string, unknown> {
  return {
    id: product.id,
    entityType: 'PRODUCT',
    name: product.name,
    price: product.price,
    stock: product.stock,
    category: product.category,
    createdAt: product.createdAt,
    updatedAt: product.updatedAt,
  };
}

function repositoryWith(send: jest.Mock): DynamoProductRepository {
  const client = { send } as unknown as DynamoDBDocumentClient;
  return new DynamoProductRepository(client, TABLE_NAME);
}

describe('DynamoProductRepository', () => {
  it('create-persists-product', async () => {
    const product = buildProduct();
    const send = jest.fn().mockResolvedValue({});
    const repository = repositoryWith(send);

    await expect(repository.create(product)).resolves.toEqual(product);

    expect(send).toHaveBeenCalledTimes(1);
    const command = send.mock.calls[0][0] as TransactWriteCommand;
    expect(command).toBeInstanceOf(TransactWriteCommand);

    const productPut = command.input.TransactItems?.[0]?.Put;
    const reservationPut = command.input.TransactItems?.[1]?.Put;

    expect(productPut?.TableName).toBe(TABLE_NAME);
    expect(productPut?.Item).toMatchObject(storedItemFor(product));
    expect(productPut?.ConditionExpression).toContain('attribute_not_exists');
    expect(reservationPut?.TableName).toBe(TABLE_NAME);
    expect(reservationPut?.Item).toMatchObject({
      id: 'PRODUCT_NAME#teclado mecánico',
      productId: product.id,
    });
  });

  it('find-returns-stored-product', async () => {
    const product = buildProduct();
    const send = jest
      .fn()
      .mockResolvedValue({ Item: storedItemFor(product) });
    const repository = repositoryWith(send);

    await expect(repository.findById(product.id)).resolves.toEqual(product);

    const command = send.mock.calls[0][0] as GetCommand;
    expect(command).toBeInstanceOf(GetCommand);
    expect(command.input.TableName).toBe(TABLE_NAME);
    expect(command.input.Key).toEqual({ id: product.id });
  });

  it('list-maps-all-products', async () => {
    const first = buildProduct();
    const second = buildProduct({
      id: '47e2b5f5-c78f-4a1e-b365-f72c2012f9c1',
      name: 'Monitor 27 pulgadas',
      price: 249.5,
      stock: 4,
      category: 'pantallas',
    });
    const send = jest.fn().mockResolvedValue({
      Items: [storedItemFor(first), storedItemFor(second)],
    });
    const repository = repositoryWith(send);

    await expect(repository.list()).resolves.toEqual([first, second]);

    const command = send.mock.calls[0][0] as ScanCommand;
    expect(command).toBeInstanceOf(ScanCommand);
    expect(command.input.TableName).toBe(TABLE_NAME);
    expect(command.input.FilterExpression).toContain('entityType');
  });

  it('update-persists-product-changes', async () => {
    const existing = buildProduct();
    const updated = buildProduct({
      price: 79.9,
      stock: 9,
      updatedAt: '2026-01-11T12:30:00.000Z',
    });
    const send = jest
      .fn()
      .mockResolvedValueOnce({ Item: storedItemFor(existing) })
      .mockResolvedValueOnce({});
    const repository = repositoryWith(send);

    await expect(repository.update(updated)).resolves.toEqual(updated);

    expect(send).toHaveBeenCalledTimes(2);
    const command = send.mock.calls[1][0] as TransactWriteCommand;
    const productPut = command.input.TransactItems?.[0]?.Put;

    expect(productPut?.TableName).toBe(TABLE_NAME);
    expect(productPut?.Item).toMatchObject(storedItemFor(updated));
    expect(productPut?.ConditionExpression).toBe('attribute_exists(id)');
  });

  it('delete-removes-product', async () => {
    const product = buildProduct();
    const send = jest
      .fn()
      .mockResolvedValueOnce({ Item: storedItemFor(product) })
      .mockResolvedValueOnce({});
    const repository = repositoryWith(send);

    await expect(repository.delete(product.id)).resolves.toBeUndefined();

    expect(send).toHaveBeenCalledTimes(2);
    const command = send.mock.calls[1][0] as TransactWriteCommand;
    const productDelete = command.input.TransactItems?.[0]?.Delete;

    expect(productDelete?.TableName).toBe(TABLE_NAME);
    expect(productDelete?.Key).toEqual({ id: product.id });
  });

  it('missing-item-returns-null', async () => {
    const send = jest.fn().mockResolvedValue({});
    const repository = repositoryWith(send);

    await expect(
      repository.findById('missing-product'),
    ).resolves.toBeNull();
  });

  it('conditional-write-failure-propagates', async () => {
    const conditionalError = new ConditionalCheckFailedException({
      message: 'The conditional request failed',
      $metadata: {},
    });
    const send = jest.fn().mockRejectedValue(conditionalError);
    const repository = repositoryWith(send);

    await expect(repository.create(buildProduct())).rejects.toBe(
      conditionalError,
    );
  });

  it('reservation-condition-translates-to-duplicate-error', async () => {
    const product = buildProduct();
    const cancellation = new TransactionCanceledException({
      message: 'Transaction cancelled',
      CancellationReasons: [
        { Code: 'None' },
        { Code: 'ConditionalCheckFailed' },
      ],
      $metadata: {},
    });
    const send = jest.fn().mockRejectedValue(cancellation);
    const repository = repositoryWith(send);

    await expect(repository.create(product)).rejects.toMatchObject({
      productName: product.name,
      cause: cancellation,
    });
    await expect(repository.create(product)).rejects.toBeInstanceOf(
      DuplicateProductNameError,
    );
  });

  it('missing-product-condition-translates-to-not-found-error', async () => {
    const existing = buildProduct();
    const cancellation = new TransactionCanceledException({
      message: 'Transaction cancelled',
      CancellationReasons: [{ Code: 'ConditionalCheckFailed' }],
      $metadata: {},
    });
    const send = jest
      .fn()
      .mockResolvedValueOnce({ Item: storedItemFor(existing) })
      .mockRejectedValueOnce(cancellation);
    const repository = repositoryWith(send);

    await expect(
      repository.update(buildProduct({ price: 99 })),
    ).rejects.toMatchObject({
      productId: existing.id,
      cause: cancellation,
    });
    await expect(
      repository.update(buildProduct({ price: 99 })),
    ).rejects.toBeInstanceOf(ProductNotFoundError);
  });
});