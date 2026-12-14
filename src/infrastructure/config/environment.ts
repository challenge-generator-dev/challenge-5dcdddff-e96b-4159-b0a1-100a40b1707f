import { config as loadDotEnvFile } from 'dotenv';

export const DEFAULT_PORT = 3000;
export const DEFAULT_AWS_REGION = 'us-east-1';
export const DEFAULT_PRODUCTS_TABLE_NAME = 'Products';

export interface EnvironmentConfig {
  readonly port: number;
  readonly awsRegion: string;
  readonly productsTableName: string;
  readonly dynamoDbEndpoint?: string;
}

export type AppEnvironment = EnvironmentConfig;

/*
 * dotenv solo incorpora valores del archivo local .env. No se leen aquí
 * AWS_ACCESS_KEY_ID ni AWS_SECRET_ACCESS_KEY: el SDK las resuelve mediante su
 * cadena estándar de proveedores cuando realmente necesita firmar una petición.
 */
loadDotEnvFile();

function readPort(rawValue: string | undefined): number {
  if (rawValue === undefined || rawValue.trim() === '') {
    return DEFAULT_PORT;
  }

  const parsedPort = Number(rawValue);

  if (
    !Number.isInteger(parsedPort) ||
    parsedPort < 1 ||
    parsedPort > 65_535
  ) {
    return DEFAULT_PORT;
  }

  return parsedPort;
}

function readRequiredText(
  rawValue: string | undefined,
  fallback: string,
): string {
  const normalizedValue = rawValue?.trim();
  return normalizedValue ? normalizedValue : fallback;
}

function readOptionalEndpoint(rawValue: string | undefined): string | undefined {
  const normalizedValue = rawValue?.trim();

  if (!normalizedValue) {
    return undefined;
  }

  try {
    const endpointUrl = new URL(normalizedValue);

    if (endpointUrl.protocol !== 'http:' && endpointUrl.protocol !== 'https:') {
      return undefined;
    }

    return normalizedValue;
  } catch {
    return undefined;
  }
}

/**
 * Construye una configuración segura para arranque local. Los valores
 * ausentes o inválidos no interrumpen el proceso; el endpoint inválido se
 * ignora para que el SDK use su resolución regional estándar.
 */
export function loadEnvironment(
  source: NodeJS.ProcessEnv = process.env,
): EnvironmentConfig {
  return Object.freeze({
    port: readPort(source.PORT),
    awsRegion: readRequiredText(
      source.AWS_REGION ?? source.AWS_DEFAULT_REGION,
      DEFAULT_AWS_REGION,
    ),
    productsTableName: readRequiredText(
      source.PRODUCTS_TABLE_NAME,
      DEFAULT_PRODUCTS_TABLE_NAME,
    ),
    dynamoDbEndpoint: readOptionalEndpoint(source.DYNAMODB_ENDPOINT),
  });
}

let cachedEnvironment: EnvironmentConfig | undefined;

export function getEnvironment(): EnvironmentConfig {
  if (!cachedEnvironment) {
    cachedEnvironment = loadEnvironment();
  }

  return cachedEnvironment;
}

/**
 * Permite aislar pruebas que modifican process.env sin alterar el módulo.
 */
export function resetEnvironmentCache(): void {
  cachedEnvironment = undefined;
}

export const environment: EnvironmentConfig = getEnvironment();
export const env = environment;
export const config = environment;
export const loadConfig = loadEnvironment;
export const getConfig = getEnvironment;

export default environment;