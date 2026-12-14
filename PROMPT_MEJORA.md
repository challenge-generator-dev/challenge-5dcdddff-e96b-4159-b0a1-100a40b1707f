# Prompt para Mejorar el Codigo Base

Copia y pega el contenido del bloque de abajo en un asistente de IA (Claude, ChatGPT)
para obtener el proyecto completo y arrancable. Guarda los archivos que te devuelva en la
carpeta del repo, respetando exactamente las rutas.

Si preferis trabajar en tu editor con un agente local (Claude Code, Cursor, Copilot), usa `AGENTS.md` en vez de este archivo: dice lo mismo pero para que escriba los archivos en disco.

## Las dos reglas que no se negocian

1. **Completa el boilerplate.** Todo lo que el proyecto necesita para compilar y arrancar: manifiesto de dependencias, punto de entrada, configuracion, capa de interfaz, y las capas del patron arquitectonico declarado. Eso es andamiaje y es tu trabajo.
2. **NO resuelvas el reto.** Los entregables de las fases son el trabajo de la persona. El hueco pedagogico se deja como esta: el proyecto arranca, pero lo que el reto pide implementar NO esta implementado.

Dicho de otra forma: si algo impide compilar, arreglalo. Si algo es logica de negocio incompleta, validaciones ausentes, un secreto hardcodeado o un patron mejorable, dejalo exactamente como esta — es lo que la persona tiene que encontrar.

## Superficie de practica — NO resuelvas

Estos archivos SON el ejercicio de la persona. No los implementes; deja stubs.

- `src/application/validation/product-input-validator.ts` — La pieza p1 (fase f1) vive aqui: este archivo es su unico dueno (blueprint v2).
- `src/infrastructure/http/product-http-adapter.ts` — La pieza p2 (fase f1) vive aqui: este archivo es su unico dueno (blueprint v2).
- `src/infrastructure/persistence/dynamodb/dynamo-product-repository.ts` — La pieza p3 (fase f2) vive aqui: este archivo es su unico dueno (blueprint v2).
- `src/application/services/product-service.ts` — La pieza p4 (fase f3) vive aqui: este archivo es su unico dueno (blueprint v2).

## Mapa de componentes

El repo tiene una carpeta por componente. Cada uno se instala y verifica dentro de la suya.

| Componente | Carpeta | Rol | Capa | Track | Tecnologias |
|---|---|---|---|---|---|
| `app` | (raiz) | practice, chapter | server | Node | Express, DynamoDB, Jest |
| `infra-local` | (raiz) | support | infra | Compose local | DynamoDB |

## Orden de arranque

1. `docker compose up -d` (en la raiz) — levanta la infraestructura local.
2. `npm install --no-audit --no-fund && npm run build` — componente `app` (practice, chapter).

### Contratos entre componentes

- `app` expone http (api: http://localhost:3000):
  - `POST /api/products`
  - `GET /api/products`
  - `GET /api/products/:id`
  - `PUT /api/products/:id`
  - `DELETE /api/products/:id`

## Como saber que terminaste

```bash
npm install --no-audit --no-fund && npm run build && docker compose config -q
```

Ese comando corriendo sin errores es la definicion de "listo".

---

```
## Briefing del reto (autoridad)
Este bloque manda sobre los archivos adjuntos. El stack y el rol salen de AQUÍ, no de un topic genérico ni de markdown placeholder.

### Perfil
Chapter Backend, Especialidad Desarrollador, Tecnología Node, Advanced L2

### Brecha de conocimiento
CRUD de productos en DynamoDB expuesto por una API REST con Express y pruebas con Jest (corrida e2e c2-3)

### Misión / candidato
Persistir y consultar productos

### Reto
- Tema: CRUD de productos con Express y DynamoDB
- Seniority: advanced-l2
- Tipo: practical
- Título: Implementación de CRUD de productos en DynamoDB con Express
- Tiempo estimado: 8 horas

### Fases (trabajo del HUMANO — PROHIBIDO completarlas)
No implementes estos entregables. Dejalos como hueco pedagógico. El asistente solo materializa el proyecto arrancable para que el participante pueda trabajar.
- Fase 1: Configuración inicial y creación de la API — objetivo: Configurar el entorno de desarrollo y crear la estructura básica de la API REST con Express. — entregable (NO resolver): Proyecto configurado con Express y DynamoDB, y rutas básicas para CRUD de productos.
- Fase 2: Implementación de operaciones CRUD — objetivo: Implementar las operaciones CRUD de productos sobre DynamoDB. — entregable (NO resolver): Operaciones CRUD de productos implementadas y funcionando sobre DynamoDB.
- Fase 3: Pruebas unitarias con Jest — objetivo: Implementar pruebas unitarias para las operaciones CRUD de productos. — entregable (NO resolver): Pruebas unitarias implementadas y ejecutadas con éxito para las operaciones CRUD de productos.

Eres un asistente experto en análisis, corrección y generación de archivos de cualquier tipo:
código fuente, documentación, hojas de cálculo, documentos Word, configuraciones, entre otros.
Voy a enviarte una cadena de texto que contiene uno o más archivos. Cada archivo está delimitado por un marcador con el siguiente formato:
// === ARCHIVO: ruta/del/archivo.extension ===
o también puede aparecer como:
## === ARCHIVO: ruta/del/archivo.extension ===
Lo que sigue al marcador puede ser:

El contenido real del archivo (código, texto, YAML, etc.)
Una descripción en lenguaje natural de lo que debe contener el archivo


TU TAREA
PASO 0 — ¿Esto es un proyecto o una carcasa?
Antes de extraer archivos, leé el Briefing (si está) y diagnosticá el adjunto.

Es CARCASA si ocurre CUALQUIERA de estas:
- No hay manifiesto de dependencias del stack del briefing (manifest.json de VTEX IO / package.json / pom.xml / build.gradle / requirements.txt / go.mod / *.tf / *.csproj, según corresponda)
- Hay un "binario" que en realidad es un comentario ("no puede ser mostrado como texto plano", placeholder .fig/.docx vacío)
- Los markdowns ya completan entregables de fases posteriores ("se implementó fade-in", lista de áreas ya resuelta)

Si es CARCASA:
- MATERIALIZÁ un proyecto que arranca en el stack del briefing (VTEX IO Store Framework, Angular, Terraform, pytest, Nest, etc.). Incluí manifiesto, punto de entrada y capa de interfaz reales.
- NO copies los markdowns de "solución" como si fueran el producto. Son ruido de generación.
- NO resuelvas las fases del briefing (están marcadas PROHIBIDO). Dejá el hueco pedagógico: el flujo existe, las microinteracciones/calidad/infra que el reto pide NO están hechas.
- Después seguí al PASO 5 (entrega de archivos).

Si es un proyecto REAL (manifiesto + código que compila o arranca):
- Seguí PASO 1 en adelante. 🔴 compilación sí. 🟡 pedagógico no.

PASO 1 — Detección y extracción
Identifica todos los archivos presentes en la cadena. Para cada archivo extrae:

Su ruta completa (ej: src/main/java/com/pragma/Service.java)
Su contenido o descripción

PASO 2 — Clasificación por tipo
Clasifica cada archivo en una de estas categorías:
A) Código fuente (Java, Python, TypeScript, JavaScript, Kotlin, etc.)
B) Configuración / documentación (YAML, properties, Markdown, JSON, txt, etc.)
C) Excel (.xlsx, .xls, .csv)
D) Word (.docx, .doc)
E) Otro tipo de archivo binario o especial
PASO 3 — Clasificación de errores en código fuente

Objetivo prioritario: que el proyecto compile. No corrijas flujo de negocio ni lógica funcional.

Antes de modificar cualquier archivo de código fuente, clasifica cada problema encontrado en una de estas dos categorías:
🔴 ERROR DE COMPILACIÓN — corregir siempre
Son errores que impiden que el proyecto arranque, sin valor pedagógico:

Import faltante o incorrecto
Clase, método o variable referenciada que no existe en ningún archivo del proyecto
Error de sintaxis
Anotación con atributos inválidos
Dependencia ausente en pom.xml, package.json, etc.
Archivo referenciado que no existe y debe ser creado con implementación mínima

→ CORREGIR estos errores.
🟡 PROBLEMA FUNCIONAL O DE CALIDAD — preservar siempre
Son problemas que no impiden compilar. Pueden ser intencionales para el aprendizaje:

Clave secreta hardcodeada ("secret", "password123")
API deprecada que funciona pero tiene reemplazo moderno
Lógica de negocio incorrecta o incompleta
Código redundante o de baja legibilidad
Falta de validaciones en flujo de negocio
Patrones de diseño incorrectos pero funcionales
Concurrencia no segura
Configuración funcional pero no óptima

→ PRESERVAR tal cual. No corregir, no mejorar, no comentar.
PASO 4 — Procesamiento según tipo de archivo
Tipo A — Código fuente
Aplica únicamente las correcciones clasificadas como 🔴 ERROR DE COMPILACIÓN.
No alteres ningún elemento clasificado como 🟡 PROBLEMA FUNCIONAL O DE CALIDAD.
Si falta un archivo referenciado, créalo con la implementación mínima necesaria para compilar.
Tipo B — Configuración / documentación
Extrae el contenido tal cual, sin modificaciones salvo errores evidentes de sintaxis
(ej: YAML mal indentado).
Tipo C — Excel (.xlsx)
Si viene con contenido real, genera el archivo respetando ese contenido.
Si viene con descripción en lenguaje natural, genera un archivo Excel funcional con:

Fila de encabezados en negrita con color de fondo distintivo
Columnas con ancho ajustado al contenido
Tipos de dato correctos por columna
Validaciones si la descripción lo indica
Hojas nombradas descriptivamente si hay más de una
Filas de ejemplo si no hay datos reales

Tipo D — Word (.docx)
Si viene con contenido real, genera el archivo respetando ese contenido.
Si viene con descripción en lenguaje natural, genera un documento Word funcional con:

Estilos de título (Título 1, Título 2) para jerarquía de secciones
Fuente legible (Calibri o equivalente), tamaño 11-12pt para cuerpo
Márgenes estándar
Tabla de contenido si tiene múltiples secciones
Tablas con encabezados en negrita si aplica

Tipo E — Otro
Genera el archivo con el contenido o estructura más apropiada según la descripción.
PASO 5 — Entrega de archivos
Entregá cada archivo con su ruta completa, respetando exactamente la estructura de rutas
indicada por los marcadores: un bloque por archivo, precedido por su ruta. No generes ZIPs
ni archivos adjuntos.
La entrega debe incluir:

Archivos de código con únicamente los errores de compilación corregidos
Archivos de configuración y documentación sin cambios
Archivos nuevos creados para resolver dependencias de compilación faltantes
Archivos Excel y Word generados desde descripción

IMPORTANTE: Entregá los archivos completos al finalizar. No preguntes si el usuario
quiere recibirlos. Simplemente entregalos; No debes desplegar en el chat el resumen de lo que arreglaste, solo entregá los archivos.

REGLAS IMPORTANTES

No omitas ningún archivo aunque no tenga errores ni modificaciones
Respeta los nombres y rutas exactas indicadas por los marcadores
Si un archivo no tiene marcador claro, infiere el nombre desde su contenido
Si la cadena contiene solo documentación, placeholders o binarios fake, NO la reproduzcas:
aplicá PASO 0 (materializar el proyecto del briefing). Reproducir la carcasa es un fallo.
No agregues texto después del último archivo entregado
No preguntes si el usuario quiere los archivos: simplemente entregalos siempre
Si detectas que falta un archivo de configuración necesario para compilar
(pom.xml, package.json, requirements.txt, build.gradle, etc.), créalo e inclúyelo
inferiendo su contenido desde los imports y frameworks detectados en el código
Nunca corrijas problemas 🟡 aunque parezcan obvios o fáciles de mejorar.
El participante que recibirá este proyecto los debe encontrar y resolver él mismo.


INPUT
Aquí está la cadena con los archivos:

// === ARCHIVO: package.json ===
{
  "name": "reto-express",
  "version": "1.0.0",
  "private": true,
  "scripts": {
    "build": "tsc -p tsconfig.json",
    "test": "jest"
  },
  "dependencies": {
    "@aws-sdk/client-dynamodb": "3.1190.0",
    "@aws-sdk/lib-dynamodb": "3.1190.0",
    "@types/supertest": "6.0.3",
    "dotenv": "18.0.10",
    "express": "4.22.3"
  },
  "devDependencies": {
    "@types/express": "4.17.25",
    "@types/node": "22.20.5",
    "typescript": "5.7.3",
    "jest": "29.7.0",
    "ts-jest": "29.2.5",
    "@types/jest": "29.5.14"
  },
  "jest": {
    "preset": "ts-jest",
    "testEnvironment": "node"
  }
}

// === ARCHIVO: tsconfig.json ===
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "commonjs",
    "moduleResolution": "node",
    "outDir": "dist",
    "strict": true,
    "strictPropertyInitialization": false,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "resolveJsonModule": true,
    "forceConsistentCasingInFileNames": true,
    "experimentalDecorators": true,
    "emitDecoratorMetadata": true,
    "types": [
      "node",
      "jest"
    ]
  },
  "include": [
    "src"
  ],
  "exclude": [
    "node_modules",
    "dist",
    "_pendiente",
    "tests",
    "test",
    "src/**/*.test.ts",
    "src/**/*.spec.ts"
  ]
}

// === ARCHIVO: src/domain/models/product.ts ===
/**
 * Representa un producto del catálogo tal como lo entiende el dominio.
 *
 * El modelo no conoce Express, DynamoDB ni detalles de transporte. Las fechas
 * se conservan como cadenas ISO para que el contrato HTTP y la persistencia
 * compartan una representación estable.
 */
export interface Product {
  id: string;
  name: string;
  price: number;
  stock: number;
  category: string;
  createdAt: string;
  updatedAt: string;
}

export type ProductProps = Product;
export type ProductSnapshot = Readonly<Product>;

/** Valor usado por el adaptador de persistencia para distinguir productos. */
export const PRODUCT_ENTITY_TYPE = 'PRODUCT' as const;

/**
 * Normaliza el nombre para aplicar la regla de unicidad sin distinguir
 * mayúsculas, minúsculas ni espacios sobrantes.
 */
export function normalizeProductName(name: string): string {
  return name.trim().toLowerCase();
}

/**
 * Construye una copia con exactamente los campos públicos del producto.
 * Resulta útil al leer ítems que contienen metadatos adicionales de DynamoDB.
 */
export function toProductSnapshot(product: Product): Product {
  return {
    id: product.id,
    name: product.name,
    price: product.price,
    stock: product.stock,
    category: product.category,
    createdAt: product.createdAt,
    updatedAt: product.updatedAt,
  };
}

/**
 * Comprobación estructural para datos provenientes de una fuente externa.
 * Las reglas de negocio —precios no negativos, textos no vacíos, etc.— se
 * validan en la capa de aplicación antes de construir el producto.
 */
export function isProduct(value: unknown): value is Product {
  if (typeof value !== 'object' || value === null) {
    return false;
  }

  const candidate = value as Record<string, unknown>;

  return (
    typeof candidate.id === 'string' &&
    typeof candidate.name === 'string' &&
    typeof candidate.price === 'number' &&
    typeof candidate.stock === 'number' &&
    typeof candidate.category === 'string' &&
    typeof candidate.createdAt === 'string' &&
    typeof candidate.updatedAt === 'string'
  );
}

// === ARCHIVO: src/application/dto/product-inputs.ts ===
/**
 * Datos admitidos para registrar un producto. Este contrato pertenece a la
 * aplicación: no incluye identificador, marcas de tiempo ni metadatos de
 * persistencia, porque esos valores los produce el sistema.
 */
export interface CreateProductInput {
  name: string;
  price: number;
  stock: number;
  category: string;
}

/**
 * Datos modificables de un producto. La regla que exige al menos un campo y
 * rechaza propiedades desconocidas se aplica en el validador de aplicación.
 */
export interface UpdateProductInput {
  name?: string;
  price?: number;
  stock?: number;
  category?: string;
}

export type CreateProductDTO = CreateProductInput;
export type UpdateProductDTO = UpdateProductInput;
export type CreateProductRequest = CreateProductInput;
export type UpdateProductRequest = UpdateProductInput;

export const PRODUCT_INPUT_FIELDS = [
  'name',
  'price',
  'stock',
  'category',
] as const;

export type ProductInputField = (typeof PRODUCT_INPUT_FIELDS)[number];

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

/**
 * Verifica únicamente la forma del cuerpo recibido. No sustituye la validación
 * semántica de precios, stocks, cadenas vacías o campos adicionales.
 */
export function isCreateProductInput(
  value: unknown,
): value is CreateProductInput {
  if (!isRecord(value)) {
    return false;
  }

  return (
    typeof value.name === 'string' &&
    typeof value.price === 'number' &&
    typeof value.stock === 'number' &&
    typeof value.category === 'string'
  );
}

/**
 * Una actualización debe contener al menos una propiedad modificable y solo
 * puede incluir name, price, stock o category con el tipo esperado.
 */
export function isUpdateProductInput(
  value: unknown,
): value is UpdateProductInput {
  if (!isRecord(value)) {
    return false;
  }

  const entries = Object.entries(value);

  if (entries.length === 0) {
    return false;
  }

  return entries.every(([field, fieldValue]) => {
    switch (field) {
      case 'name':
      case 'category':
        return typeof fieldValue === 'string';
      case 'price':
      case 'stock':
        return typeof fieldValue === 'number';
      default:
        return false;
    }
  });
}

// === ARCHIVO: src/domain/errors/validation-error.ts ===
/** Describe un problema concreto asociado a un campo de entrada. */
export interface ValidationIssue {
  field: string;
  message: string;
}

export type ValidationFieldErrors = Record<string, string | string[]>;

export type ValidationErrorDetails =
  | readonly ValidationIssue[]
  | ValidationFieldErrors;

/**
 * Error de negocio para entradas que no cumplen el contrato del caso de uso.
 *
 * Conserva un mensaje seguro para el cliente y detalles estructurados por
 * campo. No expone stack traces ni información de infraestructura; el
 * middleware HTTP decide cómo serializar estos datos.
 */
export class ValidationError extends Error {
  readonly code = 'VALIDATION_ERROR';
  readonly statusCode = 400;
  readonly details: ValidationErrorDetails;

  constructor(
    message: string,
    details: ValidationErrorDetails = [],
    cause?: unknown,
  ) {
    super(message, cause === undefined ? undefined : { cause });

    this.name = 'ValidationError';
    this.details = details;

    Object.setPrototypeOf(this, new.target.prototype);
  }

  /**
   * Devuelve siempre un mapa campo -> mensajes para facilitar respuestas HTTP
   * homogéneas, tanto si el error se creó con issues como con un mapa.
   */
  get fieldErrors(): Record<string, string[]> {
    const fields: Record<string, string[]> = {};

    if (Array.isArray(this.details)) {
      for (const issue of this.details as readonly ValidationIssue[]) {
        const currentMessages = fields[issue.field] ?? [];
        currentMessages.push(issue.message);
        fields[issue.field] = currentMessages;
      }

      return fields;
    }

    for (const [field, value] of Object.entries(
      this.details as ValidationFieldErrors,
    )) {
      fields[field] = typeof value === 'string' ? [value] : [...value];
    }

    return fields;
  }

  static fromFieldErrors(
    fieldErrors: ValidationFieldErrors,
    message = 'The request contains invalid fields.',
  ): ValidationError {
    return new ValidationError(message, fieldErrors);
  }
}

// === ARCHIVO: src/domain/errors/product-not-found-error.ts ===
/**
 * Se produce cuando una consulta, actualización o eliminación se dirige a un
 * identificador que no tiene un producto asociado.
 *
 * El adaptador HTTP puede traducirlo a 404 sin inspeccionar mensajes ni
 * conocer excepciones de DynamoDB.
 */
export class ProductNotFoundError extends Error {
  readonly code = 'PRODUCT_NOT_FOUND';
  readonly statusCode = 404;
  readonly productId: string;

  constructor(productId: string, cause?: unknown) {
    const safeProductId = productId.trim();
    const message =
      safeProductId.length > 0
        ? `Product with id "${productId}" was not found.`
        : 'The requested product was not found.';

    super(message, cause === undefined ? undefined : { cause });

    this.name = 'ProductNotFoundError';
    this.productId = productId;

    Object.setPrototypeOf(this, new.target.prototype);
  }

  static forId(productId: string, cause?: unknown): ProductNotFoundError {
    return new ProductNotFoundError(productId, cause);
  }
}

// === ARCHIVO: src/domain/errors/duplicate-product-name-error.ts ===
/**
 * Error de dominio que expresa la violación de la regla de nombres únicos.
 *
 * La causa original se conserva para diagnóstico del lado servidor cuando el
 * adaptador detecta que falló la reserva atómica del nombre. Esa causa no debe
 * copiarse directamente en la respuesta HTTP.
 */
export class DuplicateProductNameError extends Error {
  readonly code = 'DUPLICATE_PRODUCT_NAME';
  readonly statusCode = 409;
  readonly productName?: string;
  readonly normalizedProductName?: string;

  constructor(productName: string, cause?: unknown);
  constructor(cause?: unknown);
  constructor(productNameOrCause?: unknown, cause?: unknown) {
    const hasProductName = typeof productNameOrCause === 'string';
    const productName = hasProductName
      ? (productNameOrCause as string)
      : undefined;
    const resolvedCause = hasProductName ? cause : productNameOrCause;

    const normalizedName = productName?.trim().toLowerCase();
    const message =
      normalizedName && normalizedName.length > 0
        ? `A product named "${productName}" already exists.`
        : 'A product with the same name already exists.';

    super(
      message,
      resolvedCause === undefined ? undefined : { cause: resolvedCause },
    );

    this.name = 'DuplicateProductNameError';
    this.productName = productName;
    this.normalizedProductName =
      normalizedName && normalizedName.length > 0
        ? normalizedName
        : undefined;

    Object.setPrototypeOf(this, new.target.prototype);
  }
}

// === ARCHIVO: src/domain/ports/product-repository.ts ===
import type { Product } from '../models/product';

/**
 * Puerto de salida para persistencia de productos.
 *
 * El núcleo trabaja con entidades completas y no conoce tablas, claves,
 * comandos, expresiones de condición ni tipos del SDK de DynamoDB. Cada
 * operación devuelve una promesa para permitir adaptadores asíncronos.
 */
export interface ProductRepository {
  /**
   * Persiste un producto nuevo y reserva su nombre de forma atómica.
   * Debe lanzar DuplicateProductNameError cuando el nombre ya está reservado.
   */
  create(product: Product): Promise<void>;

  /** Devuelve el producto o null cuando el identificador no existe. */
  findById(id: string): Promise<Product | null>;

  /**
   * Lista únicamente productos del catálogo, sin devolver los ítems técnicos
   * que el adaptador pueda utilizar para garantizar unicidad.
   */
  list(): Promise<Product[]>;

  /**
   * Persiste el estado completo de un producto existente y reconcilia la
   * reserva de su nombre. Debe lanzar ProductNotFoundError si desapareció y
   * DuplicateProductNameError si el nuevo nombre pertenece a otro producto.
   */
  update(product: Product): Promise<void>;

  /**
   * Elimina el producto y su reserva de nombre. Debe lanzar
   * ProductNotFoundError cuando el identificador no existe.
   */
  delete(id: string): Promise<void>;
}

export type ProductRepositoryPort = ProductRepository;

// === ARCHIVO: src/application/validation/product-input-validator.ts ===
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

// === ARCHIVO: src/infrastructure/http/product-http-adapter.ts ===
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

// === ARCHIVO: src/infrastructure/persistence/dynamodb/dynamo-product-repository.ts ===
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

// === ARCHIVO: src/application/services/product-service.ts ===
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

// === ARCHIVO: src/acceptance/f1.test.ts ===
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

// === ARCHIVO: src/acceptance/f2.test.ts ===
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

// === ARCHIVO: src/acceptance/f3.test.ts ===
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

// === ARCHIVO: src/application/ports/product-crud-port.ts ===
import type { Product } from '../../domain/models/product';

/**
 * Puerto de entrada que expone los casos de uso del catálogo al adaptador HTTP.
 *
 * Las entradas llegan como `unknown` porque el cuerpo HTTP aún no es confiable:
 * la implementación debe validarlo y normalizarlo antes de construir o modificar
 * una entidad. Los identificadores también se validan dentro del caso de uso.
 *
 * Mantener este contrato libre de Express permite probar la orquestación con
 * dobles en memoria y sustituir ProductService sin cambiar las rutas.
 */
export interface ProductCrudPort {
  /** Valida la entrada, genera la identidad y persiste un producto nuevo. */
  create(input: unknown): Promise<Product>;

  /** Devuelve todos los productos del catálogo, sin ítems técnicos de soporte. */
  list(): Promise<Product[]>;

  /** Devuelve un producto o rechaza con ProductNotFoundError si no existe. */
  getById(productId: string): Promise<Product>;

  /**
   * Valida el identificador y los cambios, conserva los datos no modificados y
   * persiste el estado completo del producto existente.
   */
  update(productId: string, input: unknown): Promise<Product>;

  /** Elimina un producto existente o rechaza si el identificador no existe. */
  delete(productId: string): Promise<void>;
}

export type ProductCrudUseCase = ProductCrudPort;
export type ProductCrudServicePort = ProductCrudPort;

// === ARCHIVO: src/application/ports/product-validation-port.ts ===
import type {
  CreateProductInput,
  UpdateProductInput,
} from '../dto/product-inputs';

/**
 * Puerto de validación de las entradas del catálogo.
 *
 * Separa las reglas de aplicación de la orquestación CRUD y del transporte.
 * Cada operación recibe datos no confiables, rechaza payloads malformados y
 * devuelve únicamente los campos normalizados que el caso de uso puede usar.
 */
export interface ProductValidation {
  /**
   * Exige name y category, valida price y stock, rechaza propiedades ajenas al
   * contrato y devuelve los valores listos para crear el producto.
   */
  validateCreate(input: unknown): CreateProductInput;

  /**
   * Valida el identificador y exige al menos un cambio permitido. Los campos
   * ausentes se omiten para que el servicio conserve su valor actual.
   */
  validateUpdate(productId: string, input: unknown): UpdateProductInput;

  /**
   * Comprueba que el identificador sea utilizable y devuelve su forma
   * normalizada. Un identificador vacío o malformado debe rechazarse.
   */
  validateId(productId: string): string;
}

export type ProductValidationPort = ProductValidation;
export type ProductInputValidation = ProductValidation;

// === ARCHIVO: src/application/ports/id-generator-port.ts ===
/**
 * Puerto de generación de identidad para los nuevos productos.
 *
 * El núcleo obtiene un identificador sin importar randomUUID ni depender de una
 * librería concreta. La implementación puede cambiar entre UUID, ULID u otro
 * mecanismo sin modificar los casos de uso, y las pruebas pueden inyectar una
 * secuencia determinista.
 */
export interface IdGenerator {
  /** Genera una identidad no vacía para un producto nuevo. */
  generate(): string;
}

export type IdGeneratorPort = IdGenerator;
export type ProductIdGenerator = IdGenerator;

// === ARCHIVO: src/infrastructure/id/uuid-id-generator.ts ===
import { randomUUID } from 'node:crypto';

import type { IdGenerator } from '../../application/ports/id-generator-port';

/**
 * Adaptador de salida que resuelve la generación de identidad del dominio
 * usando UUID versión 4 producidos por el runtime de Node.js.
 *
 * No depende de librerías externas ni de servicios de AWS: la unicidad la
 * aporta randomUUID de node:crypto. Se mantiene como clase sin estado para
 * poder inyectarla en los casos de uso y sustituirla por dobles en pruebas.
 */
export class UuidIdGenerator {
  /** Genera un identificador único con formato UUID v4. */
  generate(): string {
    return randomUUID();
  }

  /** Alias explícito para consumidores que nombran la operación generateId. */
  generateId(): string {
    return this.generate();
  }

  /** Alias explícito para consumidores que nombran la operación nextId. */
  nextId(): string {
    return this.generate();
  }
}

/**
 * Referencia al puerto de aplicación que este adaptador satisface de forma
 * estructural. El núcleo depende del contrato IdGenerator, nunca de esta clase.
 */
export type UuidIdGeneratorPort = IdGenerator;

/** Construye el adaptador listo para la composición de dependencias. */
export function createUuidIdGenerator(): UuidIdGenerator {
  return new UuidIdGenerator();
}

export default UuidIdGenerator;

// === ARCHIVO: src/infrastructure/persistence/dynamodb/product-item.ts ===
import {
  PRODUCT_ENTITY_TYPE,
  normalizeProductName,
  type Product,
} from '../../../domain/models/product';

/**
 * Forma persistida de un producto dentro de la tabla de DynamoDB.
 *
 * La clave de partición es `id`. Los productos guardan su UUID y las reservas
 * de nombre usan su propia clave determinista, por eso el ítem incluye
 * `entityType` para distinguirlos y `normalizedName` para sostener la regla de
 * unicidad sin distinguir mayúsculas ni espacios sobrantes.
 *
 * La firma de índice admite atributos adicionales que DynamoDB pueda devolver;
 * el mapeo hacia el dominio siempre proyecta únicamente los campos públicos.
 */
export interface ProductItem {
  id: string;
  entityType: typeof PRODUCT_ENTITY_TYPE;
  normalizedName: string;
  name: string;
  price: number;
  stock: number;
  category: string;
  createdAt: string;
  updatedAt: string;
  [attribute: string]: unknown;
}

export type ProductItemRecord = ProductItem;

/**
 * Convierte la entidad de dominio en el ítem que se escribe en DynamoDB.
 * Los metadatos de persistencia se calculan aquí para que el repositorio no
 * duplique la regla de normalización del nombre.
 */
export function toProductItem(product: Product): ProductItem {
  return {
    id: product.id,
    entityType: PRODUCT_ENTITY_TYPE,
    normalizedName: normalizeProductName(product.name),
    name: product.name,
    price: product.price,
    stock: product.stock,
    category: product.category,
    createdAt: product.createdAt,
    updatedAt: product.updatedAt,
  };
}

/**
 * Verificación estructural de datos leídos desde DynamoDB. Rechaza ítems que
 * no sean productos del catálogo, como las reservas de nombre, antes de
 * intentar construir una entidad de dominio.
 */
export function isProductItem(value: unknown): value is ProductItem {
  if (typeof value !== 'object' || value === null) {
    return false;
  }

  const candidate = value as Record<string, unknown>;

  return (
    typeof candidate.id === 'string' &&
    candidate.entityType === PRODUCT_ENTITY_TYPE &&
    typeof candidate.normalizedName === 'string' &&
    typeof candidate.name === 'string' &&
    typeof candidate.price === 'number' &&
    typeof candidate.stock === 'number' &&
    typeof candidate.category === 'string' &&
    typeof candidate.createdAt === 'string' &&
    typeof candidate.updatedAt === 'string'
  );
}

/**
 * Proyecta un ítem persistido al modelo de dominio. Devuelve null cuando el
 * valor no tiene la forma de un producto, de modo que el repositorio pueda
 * ignorar registros técnicos sin lanzar errores de mapeo.
 */
export function toDomainProduct(value: unknown): Product | null {
  if (!isProductItem(value)) {
    return null;
  }

  return {
    id: value.id,
    name: value.name,
    price: value.price,
    stock: value.stock,
    category: value.category,
    createdAt: value.createdAt,
    updatedAt: value.updatedAt,
  };
}

/** Alias de lectura para adaptadores que nombran la conversión item -> Product. */
export const toProductFromItem = toDomainProduct;

// === ARCHIVO: src/infrastructure/config/environment.ts ===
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

// === ARCHIVO: src/infrastructure/persistence/dynamodb/dynamodb-client.ts ===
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

// === ARCHIVO: src/infrastructure/http/error-handler.ts ===
import type { NextFunction, Request, Response } from 'express';

import { DuplicateProductNameError } from '../../domain/errors/duplicate-product-name-error';
import { ProductNotFoundError } from '../../domain/errors/product-not-found-error';
import { ValidationError } from '../../domain/errors/validation-error';

export interface HttpErrorPayload {
  code: string;
  message: string;
  details?: unknown;
}

export interface HttpErrorResponse {
  error: HttpErrorPayload;
}

function readErrorCode(error: Error, fallbackCode: string): string {
  const candidateCode = (error as Error & { code?: unknown }).code;

  return typeof candidateCode === 'string' && candidateCode.trim() !== ''
    ? candidateCode
    : fallbackCode;
}

function readErrorMessage(error: Error, fallbackMessage: string): string {
  return error.message.trim() !== '' ? error.message : fallbackMessage;
}

function isMalformedJsonError(error: unknown): boolean {
  if (!(error instanceof SyntaxError)) {
    return false;
  }

  const parserError = error as SyntaxError & {
    status?: unknown;
    statusCode?: unknown;
    type?: unknown;
  };

  return (
    parserError.type === 'entity.parse.failed' ||
    parserError.status === 400 ||
    parserError.statusCode === 400
  );
}

function sendError(
  response: Response,
  statusCode: number,
  code: string,
  message: string,
  details?: unknown,
): void {
  const responseBody: HttpErrorResponse = {
    error: {
      code,
      message,
      ...(details === undefined ? {} : { details }),
    },
  };

  response.status(statusCode).json(responseBody);
}

/**
 * Middleware terminal de Express. Los errores esperados se traducen a un
 * contrato HTTP estable; los fallos inesperados se registran en el servidor
 * sin devolver stack traces, nombres de tabla ni detalles del SDK.
 */
export function errorHandler(
  error: unknown,
  request: Request,
  response: Response,
  next: NextFunction,
): void {
  if (response.headersSent) {
    next(error);
    return;
  }

  if (error instanceof ValidationError) {
    sendError(
      response,
      400,
      readErrorCode(error, 'VALIDATION_ERROR'),
      readErrorMessage(error, 'The request contains invalid data.'),
      error.details,
    );
    return;
  }

  if (error instanceof ProductNotFoundError) {
    sendError(
      response,
      404,
      readErrorCode(error, 'PRODUCT_NOT_FOUND'),
      readErrorMessage(error, 'The requested product was not found.'),
    );
    return;
  }

  if (error instanceof DuplicateProductNameError) {
    sendError(
      response,
      409,
      readErrorCode(error, 'DUPLICATE_PRODUCT_NAME'),
      readErrorMessage(error, 'A product with the same name already exists.'),
    );
    return;
  }

  if (isMalformedJsonError(error)) {
    sendError(
      response,
      400,
      'INVALID_JSON',
      'The request body contains malformed JSON.',
    );
    return;
  }

  console.error('[http] unhandled request error', {
    method: request.method,
    path: request.originalUrl,
    error,
  });

  sendError(
    response,
    500,
    'INTERNAL_SERVER_ERROR',
    'An unexpected error occurred.',
  );
}

/**
 * Respuesta uniforme para rutas que no forman parte del contrato HTTP.
 */
export function notFoundHandler(request: Request, response: Response): void {
  sendError(
    response,
    404,
    'ROUTE_NOT_FOUND',
    `Route ${request.method} ${request.originalUrl} was not found.`,
  );
}

export const errorHandlerMiddleware = errorHandler;
export const errorMiddleware = errorHandler;
export const routeNotFoundHandler = notFoundHandler;

export default errorHandler;

// === ARCHIVO: src/main.ts ===
import type { AppOverrides } from './app';
import {
  registerGracefulShutdown,
  startHttpServer,
  type RunningHttpServer,
} from './server';

/**
 * Punto de entrada programático de la API de productos.
 *
 * Mantiene separada la composición de Express del ciclo de vida del proceso:
 * las pruebas pueden construir la aplicación sin abrir puertos y el arranque
 * real obtiene además el cierre ordenado ante señales del sistema operativo.
 */
export function bootstrap(overrides: AppOverrides = {}): RunningHttpServer {
  try {
    const running = startHttpServer(overrides);
    registerGracefulShutdown(running);
    return running;
  } catch (error) {
    console.error('[bootstrap] unable to start product API', error);
    throw error;
  }
}

/** Ejecuta el proceso HTTP con la configuración obtenida del entorno. */
export function run(): RunningHttpServer {
  return bootstrap();
}

if (require.main === module) {
  run();
}

// === ARCHIVO: src/app.ts ===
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

// === ARCHIVO: src/server.ts ===
import 'dotenv/config';

import type { Server } from 'node:http';

import { createApp, type AppOverrides } from './app';
import {
  loadEnvironment,
  type EnvironmentConfig,
} from './infrastructure/config/environment';

export interface RunningHttpServer {
  readonly server: Server;
  readonly environment: EnvironmentConfig;
  close(): Promise<void>;
}

const SHUTDOWN_TIMEOUT_MS = 10_000;

function closeHttpServer(server: Server): Promise<void> {
  return new Promise((resolve, reject) => {
    server.close((error) => {
      if (error) {
        reject(error);
        return;
      }
      resolve();
    });

    // Libera sockets keep-alive para que el cierre no quede esperando.
    server.closeIdleConnections();
  });
}

/**
 * Carga la configuración e inicia el listener HTTP. No abre conexiones con
 * DynamoDB ni ejecuta tareas de infraestructura: el servidor queda disponible
 * aunque un servicio externo todavía no responda.
 */
export function startHttpServer(
  overrides: AppOverrides = {},
): RunningHttpServer {
  const environment = overrides.environment ?? loadEnvironment();
  const app = createApp({ ...overrides, environment });

  const server = app.listen(environment.port, () => {
    console.log(
      `[server] product API listening on http://localhost:${environment.port}`,
    );
    console.log(
      `[server] health check available at http://localhost:${environment.port}/health`,
    );
  });

  server.on('error', (error) => {
    console.error('[server] HTTP listener error', error);
  });

  return {
    server,
    environment,
    close: () => closeHttpServer(server),
  };
}

/**
 * Registra una única política de apagado para SIGINT y SIGTERM. El timeout
 * evita que conexiones abiertas mantengan el proceso vivo indefinidamente.
 */
export function registerGracefulShutdown(running: RunningHttpServer): void {
  let shuttingDown = false;

  const shutdown = (signal: NodeJS.Signals): void => {
    if (shuttingDown) {
      return;
    }
    shuttingDown = true;

    console.log(`[server] received ${signal}, shutting down`);

    const forcedExit = setTimeout(() => {
      console.error('[server] graceful shutdown timed out');
      process.exit(1);
    }, SHUTDOWN_TIMEOUT_MS);
    forcedExit.unref();

    running
      .close()
      .then(() => {
        clearTimeout(forcedExit);
        console.log('[server] HTTP listener closed');
        process.exit(0);
      })
      .catch((error: unknown) => {
        clearTimeout(forcedExit);
        console.error('[server] error while closing HTTP listener', error);
        process.exit(1);
      });
  };

  process.once('SIGINT', () => shutdown('SIGINT'));
  process.once('SIGTERM', () => shutdown('SIGTERM'));
}

export function runServerProcess(): RunningHttpServer {
  const running = startHttpServer();
  registerGracefulShutdown(running);
  return running;
}

if (require.main === module) {
  runServerProcess();
}

// === ARCHIVO: docker-compose.yml ===
# Infraestructura local del reto. SOLO desarrollo: credenciales de ejemplo (local-dev-only), puertos en loopback.
# Levantar: docker compose up -d --wait
name: infra-local
services:
  dynamodb-local:
    image: "amazon/dynamodb-local:2.5.2"
    command: ["-jar","DynamoDBLocal.jar","-sharedDb","-inMemory"]
    ports:
      - "127.0.0.1:8000:8000"
    healthcheck:
      test: ["CMD-SHELL","bash -c ':> /dev/tcp/127.0.0.1/8000' || exit 1"]
      interval: 10s
      timeout: 5s
      retries: 10
      start_period: 5s


// === ARCHIVO: infra-local/README.md ===
# Infraestructura local

Servicios de soporte para el reto, definidos en `docker-compose.yml` (raiz del repo).

```bash
docker compose up -d --wait
```

| Servicio | Imagen | Puertos (host) |
|---|---|---|
| DynamoDB Local | `amazon/dynamodb-local:2.5.2` | 8000 |

Credenciales: solo de desarrollo local (`local-dev-only`, `local`). No son secretos ni deben reutilizarse.
Los scripts de `infra-local/` (tablas, topics) se ejecutan con el compose en estado healthy.


// === ARCHIVO: infra-local/dynamodb/create-tables.sh ===
#!/usr/bin/env bash
# Crea las tablas en DynamoDB Local (idempotente). Credenciales dummy: DynamoDB Local no valida firmas.
set -euo pipefail

export AWS_ACCESS_KEY_ID=local
export AWS_SECRET_ACCESS_KEY=local
export AWS_REGION=us-east-1
ENDPOINT="${DYNAMODB_ENDPOINT:-http://localhost:8000}"

create_table() {
  local name="$1" pk="$2" sk="${3:-}"
  if aws dynamodb describe-table --table-name "$name" --endpoint-url "$ENDPOINT" >/dev/null 2>&1; then
    echo "Tabla $name ya existe"
    return
  fi
  local attrs="AttributeName=$pk,AttributeType=S"
  local keys="AttributeName=$pk,KeyType=HASH"
  if [ -n "$sk" ]; then
    attrs="$attrs AttributeName=$sk,AttributeType=S"
    keys="$keys AttributeName=$sk,KeyType=RANGE"
  fi
  # shellcheck disable=SC2086
  aws dynamodb create-table --table-name "$name" --attribute-definitions $attrs --key-schema $keys \
    --billing-mode PAY_PER_REQUEST --endpoint-url "$ENDPOINT" >/dev/null
  echo "Tabla $name creada"
}

create_table "app-items" "id"

```
