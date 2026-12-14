import {
  DynamoDBClient,
  type DynamoDBClientConfig,
} from '@aws-sdk/client-dynamodb';
import { DynamoDBDocumentClient } from '@aws-sdk/lib-dynamodb';
import type { EnvironmentConfig } from '../../config/environment';

/**
 * Subconjunto de configuración necesario para construir el cliente.
 * Se declara con Pick para que el adaptador dependa solo de los datos de
 * conexión y no del resto del entorno de la aplicación.
 */
export type DynamoDBConnectionSettings = Pick<
  EnvironmentConfig,
  'awsRegion' | 'dynamoDbEndpoint'
>;

/**
 * Opciones de marshalling del DocumentClient.
 * removeUndefinedValues evita que atributos opcionales sin valor terminen
 * convertidos en errores de serialización al escribir ítems en DynamoDB.
 */
export const DYNAMODB_MARSHALL_OPTIONS = {
  removeUndefinedValues: true,
  convertEmptyValues: false,
  convertClassInstanceToMap: false,
} as const;

export const DYNAMODB_UNMARSHALL_OPTIONS = {
  wrapNumbers: false,
} as const;

/**
 * Extrae la configuración de conexión desde el entorno ya validado.
 * Las credenciales NO se leen aquí: el SDK las resuelve con su cadena
 * estándar (variables de entorno, perfil compartido, rol de ejecución, etc.).
 */
export function resolveDynamoDBConnectionSettings(
  environment: EnvironmentConfig,
): DynamoDBConnectionSettings {
  return {
    awsRegion: environment.awsRegion,
    dynamoDbEndpoint: environment.dynamoDbEndpoint,
  };
}

/**
 * Construye la configuración del cliente base. El endpoint solo se agrega
 * cuando existe, para no interferir con la resolución regional estándar de AWS.
 */
export function buildDynamoDBClientConfig(
  settings: DynamoDBConnectionSettings,
): DynamoDBClientConfig {
  const clientConfig: DynamoDBClientConfig = {
    region: settings.awsRegion,
  };

  if (settings.dynamoDbEndpoint) {
    clientConfig.endpoint = settings.dynamoDbEndpoint;
  }

  return clientConfig;
}

/**
 * Crea el cliente de bajo nivel. No abre conexiones ni valida credenciales:
 * esa resolución ocurre de forma perezosa en el primer comando enviado.
 */
export function createDynamoDBClient(
  settings: DynamoDBConnectionSettings,
): DynamoDBClient {
  return new DynamoDBClient(buildDynamoDBClientConfig(settings));
}

/**
 * Fábrica principal del adaptador de persistencia.
 * Envuelve el cliente base con DynamoDBDocumentClient para trabajar con
 * objetos JavaScript planos en lugar de AttributeValue.
 */
export function createDynamoDBDocumentClient(
  settings: DynamoDBConnectionSettings,
): DynamoDBDocumentClient {
  const dynamoDBClient = createDynamoDBClient(settings);

  return DynamoDBDocumentClient.from(dynamoDBClient, {
    marshallOptions: { ...DYNAMODB_MARSHALL_OPTIONS },
    unmarshallOptions: { ...DYNAMODB_UNMARSHALL_OPTIONS },
  });
}

let sharedDocumentClient: DynamoDBDocumentClient | undefined;

/**
 * Devuelve una instancia compartida por proceso. La creación es perezosa para
 * que la aplicación pueda arrancar aunque DynamoDB no esté disponible.
 */
export function getSharedDynamoDBDocumentClient(
  environment: EnvironmentConfig,
): DynamoDBDocumentClient {
  if (!sharedDocumentClient) {
    sharedDocumentClient = createDynamoDBDocumentClient(
      resolveDynamoDBConnectionSettings(environment),
    );
  }

  return sharedDocumentClient;
}

/**
 * Libera la referencia compartida sin realizar operaciones de red.
 * Se usa en pruebas o reinicios controlados del contexto de la aplicación.
 */
export function resetSharedDynamoDBDocumentClient(): void {
  sharedDocumentClient = undefined;
}

export function releaseSharedDynamoDBDocumentClient(): void {
  resetSharedDynamoDBDocumentClient();
}

// Alias explícitos para composición y pruebas, manteniendo una sola implementación.
export const getDynamoDBDocumentClient = getSharedDynamoDBDocumentClient;
export const buildDynamoDBDocumentClient = createDynamoDBDocumentClient;
export const toDynamoDBClientConfig = buildDynamoDBClientConfig;
export const getDynamoDBConnectionSettings = resolveDynamoDBConnectionSettings;

export default {
  resolveDynamoDBConnectionSettings,
  buildDynamoDBClientConfig,
  createDynamoDBClient,
  createDynamoDBDocumentClient,
  getSharedDynamoDBDocumentClient,
  resetSharedDynamoDBDocumentClient,
};