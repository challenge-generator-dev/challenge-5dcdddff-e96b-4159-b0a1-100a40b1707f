import express, { type Express } from 'express';

import type { IdGenerator } from './application/ports/id-generator-port';
import { ProductService } from './application/services/product-service';
import { ProductInputValidator } from './application/validation/product-input-validator';
import type { ProductRepository } from './domain/ports/product-repository';
import {
  loadEnvironment,
  type EnvironmentConfig,
} from './infrastructure/config/environment';
import {
  errorHandler,
  notFoundHandler,
} from './infrastructure/http/error-handler';
import { ProductHttpAdapter } from './infrastructure/http/product-http-adapter';
import { UuidIdGenerator } from './infrastructure/id/uuid-id-generator';
import { createDynamoDBDocumentClient } from './infrastructure/persistence/dynamodb/dynamodb-client';
import { DynamoProductRepository } from './infrastructure/persistence/dynamodb/dynamo-product-repository';

// Arquitectura hexagonal pragmática: este archivo es el composition root.
// Cablea dominio, casos de uso y adaptadores sin abrir conexiones al arrancar.
// El cliente de DynamoDB solo contacta AWS cuando un comando se ejecuta.

/**
 * Dependencias reemplazables para pruebas. Los overrides permiten ejercitar
 * el contrato HTTP completo con dobles en memoria, sin credenciales ni red.
 */
export interface AppOverrides {
  readonly environment?: EnvironmentConfig;
  readonly productRepository?: ProductRepository;
  readonly idGenerator?: IdGenerator;
}

export interface ApplicationContext {
  readonly app: Express;
  readonly environment: EnvironmentConfig;
  readonly productRepository: ProductRepository;
  readonly productHttpAdapter: ProductHttpAdapter;
}

function createDefaultProductRepository(
  environment: EnvironmentConfig,
): ProductRepository {
  const documentClient = createDynamoDBDocumentClient(environment);
  return new DynamoProductRepository(
    documentClient,
    environment.productsTableName,
  );
}

/**
 * Composition root de la aplicación. El servicio de productos y el adaptador
 * HTTP se construyen aquí; el router se monta directamente sobre el adaptador.
 */
export function createApplication(
  overrides: AppOverrides = {},
): ApplicationContext {
  const environment = overrides.environment ?? loadEnvironment();
  const productRepository =
    overrides.productRepository ??
    createDefaultProductRepository(environment);
  const idGenerator: IdGenerator =
    overrides.idGenerator ?? new UuidIdGenerator();

  const validator = new ProductInputValidator();
  const productService = new ProductService(
    productRepository,
    validator,
    idGenerator,
  );
  const productHttpAdapter = new ProductHttpAdapter(productService);

  const app = express();
  app.disable('x-powered-by');
  app.use(express.json({ limit: '1mb' }));

  app.get('/health', (_request, response) => {
    response.status(200).json({
      status: 'ok',
      service: 'product-catalog-api',
      timestamp: new Date().toISOString(),
      uptimeSeconds: Math.floor(process.uptime()),
    });
  });

  app.use('/api/products', productHttpAdapter.buildRouter());
  app.use(notFoundHandler);
  app.use(errorHandler);

  return {
    app,
    environment,
    productRepository,
    productHttpAdapter,
  };
}

export function createApp(overrides: AppOverrides = {}): Express {
  return createApplication(overrides).app;
}

export default createApp;