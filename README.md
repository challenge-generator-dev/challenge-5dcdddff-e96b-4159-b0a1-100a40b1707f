# Implementación de CRUD de productos en DynamoDB con Express

El sistema de gestión de productos de una tienda en línea requiere la implementación de operaciones CRUD sobre una base de datos DynamoDB, expuestas a través de una API REST construida con Express. Los productos tienen atributos como nombre, precio, stock y categoría. La API debe manejar errores como precios negativos y nombres duplicados. Además, se deben implementar pruebas unitarias con Jest para asegurar la funcionalidad de las operaciones CRUD.

## Informacion General

| Campo | Valor |
|-------|-------|
| **Tema** | CRUD de productos con Express y DynamoDB |
| **Nivel** | advanced-l2 |
| **Tipo** | practical |
| **Tiempo estimado** | 8 horas |

## Fases del Reto

### Fase 0: Configuración del Proyecto

**Objetivo:** Tener el proyecto base del reto funcionando en tu máquina: clonar el repositorio, instalar las herramientas y ejecutar el comando de verificación antes de empezar a practicar.

**Tiempo estimado:** 15-30 minutos

**Instrucciones:**

- Instala las herramientas para ejecutar el proyecto: Node.js 18+ y npm.
- Clona el repositorio del reto (el enlace viene en la entrega del reto y en la sección "Repositorio del Proyecto" del PDF) y ábrelo en tu IDE.
- Instala las dependencias y ejecuta `npm install --no-audit --no-fund && npm run build && docker compose config -q` en la raíz del repositorio.
- Si el comando falla, revisa el mensaje: puede deberse a bloques de práctica (`TODO(reto)`) todavía vacíos; el resto del repositorio no debería romperlo.
- Ubica los archivos de práctica: son los que contienen `TODO(reto)` (búscalos en el repositorio). Lee el README.md y el AGENTS.md antes de empezar.

**Entregable:** Ejecuta `npm install --no-audit --no-fund && npm run build && docker compose config -q`; debe terminar sin errores. Si falla, revisa el mensaje antes de tocar código.

<details>
<summary>Pistas de conocimiento</summary>

- Los archivos con `TODO(reto)` son el ejercicio: el resto del repositorio ya está resuelto y no hace falta tocarlo.
- Si el comando de verificación falla, revisa la versión de las herramientas instaladas antes de modificar código.
- AGENTS.md describe el reto, el comando de verificación y las reglas del repositorio.

</details>

### Fase 1: Configuración inicial y creación de la API

**Objetivo:** Configurar el entorno de desarrollo y crear la estructura básica de la API REST con Express.

**Tiempo estimado:** 2 horas

**Instrucciones:**

- Configura el proyecto con Express y DynamoDB.
- Crea las rutas básicas para las operaciones CRUD (crear, leer, actualizar, eliminar) de productos.

**Entregable:** Proyecto configurado con Express y DynamoDB, y rutas básicas para CRUD de productos.

<details>
<summary>Pistas de conocimiento</summary>

- Recuerda que DynamoDB es una base de datos NoSQL.
- Las rutas deben seguir el estándar REST.

</details>

### Fase 2: Implementación de operaciones CRUD

**Objetivo:** Implementar las operaciones CRUD de productos sobre DynamoDB.

**Tiempo estimado:** 3 horas

**Instrucciones:**

- Implementa la lógica para crear, leer, actualizar y eliminar productos en DynamoDB.
- Maneja errores como precios negativos y nombres duplicados.

**Entregable:** Operaciones CRUD de productos implementadas y funcionando sobre DynamoDB.

<details>
<summary>Pistas de conocimiento</summary>

- Utiliza los métodos proporcionados por el SDK de DynamoDB para interactuar con la base de datos.
- Considera cómo manejarías los errores de validación en tu implementación.

</details>

### Fase 3: Pruebas unitarias con Jest

**Objetivo:** Implementar pruebas unitarias para las operaciones CRUD de productos.

**Tiempo estimado:** 3 horas

**Instrucciones:**

- Escribe pruebas unitarias con Jest para asegurar la funcionalidad de las operaciones CRUD.
- Asegúrate de que las pruebas cubran casos exitosos y de error.

**Entregable:** Pruebas unitarias implementadas y ejecutadas con éxito para las operaciones CRUD de productos.

<details>
<summary>Pistas de conocimiento</summary>

- Utiliza Jest para escribir tus pruebas unitarias.
- Considera cómo simularías la interacción con DynamoDB en tus pruebas.

</details>

## Dimensiones Evaluadas

- **queEs**: ¿Qué son las operaciones CRUD y por qué son importantes en una API REST?
- **paraQueSirve**: ¿Para qué sirve DynamoDB en este contexto y cómo se integra con Express?
- **comoSeUsa**: ¿Cómo se usan las pruebas unitarias en Jest para asegurar la funcionalidad de una API REST?
- **erroresComunes**: ¿Cuáles son los errores comunes al implementar operaciones CRUD y cómo se pueden manejar?
- **queDecisionesImplica**: ¿Qué decisiones implica la implementación de una API REST con DynamoDB y Jest?

## Criterios de Evaluacion

- Configuración correcta del proyecto con Express y DynamoDB.
- Implementación de las operaciones CRUD de productos sobre DynamoDB.
- Manejo de errores como precios negativos y nombres duplicados.
- Implementación de pruebas unitarias con Jest para las operaciones CRUD de productos.

## Mapa de fases

La **Fase 0** es clonar el repositorio, instalar dependencias y correr las pruebas de aceptacion: todas fallan porque la logica de cada pieza esta pendiente.

| Fase | Pieza (skill) | Archivo:simbolo | Criterios | Prueba | Comando |
|------|---------------|-----------------|-----------|--------|---------|
| f1 — Configuración inicial y creación de la API | Validación y normalización de entradas en el núcleo | `src/application/validation/product-input-validator.ts:ProductInputValidator` | El proyecto arranca con Express y obtiene la configuración de DynamoDB desde el entorno, sin credenciales embebidas.; ProductHttpAdapter registra las rutas CRUD de productos y delega en ProductCrudPort sin implementar reglas de negocio.; ProductInputValidator acepta entradas válidas y rechaza datos de creación, actualización o identificadores inválidos antes de cualquier persistencia. | `src/acceptance/f1.test.ts` | `npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f1.test.ts` |
| f1 — Configuración inicial y creación de la API | Exposición HTTP delgada sobre puertos de aplicación | `src/infrastructure/http/product-http-adapter.ts:ProductHttpAdapter` | El proyecto arranca con Express y obtiene la configuración de DynamoDB desde el entorno, sin credenciales embebidas.; ProductHttpAdapter registra las rutas CRUD de productos y delega en ProductCrudPort sin implementar reglas de negocio.; ProductInputValidator acepta entradas válidas y rechaza datos de creación, actualización o identificadores inválidos antes de cualquier persistencia. | `src/acceptance/f1.test.ts` | `npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f1.test.ts` |
| f2 — Implementación de operaciones CRUD | Persistencia CRUD y mapeo de ítems DynamoDB | `src/infrastructure/persistence/dynamodb/dynamo-product-repository.ts:DynamoProductRepository` | DynamoProductRepository implementa create, findById, list, update y delete usando un DynamoDBDocumentClient inyectado.; El repositorio conserva el mapeo entre Product y el ítem persistido y devuelve null cuando una consulta no encuentra el producto.; Los fallos condicionales o de comunicación del cliente DynamoDB se propagan como errores y nunca como operaciones exitosas. | `src/acceptance/f2.test.ts` | `npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f2.test.ts` |
| f3 — Pruebas unitarias con Jest | Orquestación CRUD comprobable mediante puertos y dobles | `src/application/services/product-service.ts:ProductService` | La suite Jest ejercita create, list, getById, update y delete mediante ProductService y dobles de sus puertos.; Las pruebas cubren producto inexistente, entrada inválida y fallo del repositorio, verificando también que no se produzcan escrituras indebidas.; Las pruebas unitarias no abren puertos HTTP ni realizan llamadas reales a DynamoDB.; ProductService implementa ProductCrudPort para integrarse con el adaptador HTTP construido en f1. | `src/acceptance/f3.test.ts` | `npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f3.test.ts` |

## Pruebas de aceptacion

Las pruebas de aceptacion (columna "Prueba" de la tabla) son de **solo lectura**: definen que significa "listo". No las edites, no las borres y no les agregues `skip`; lo que se resuelve es el codigo de cada pieza.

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

## Verificacion

Ejecuta este comando; debe terminar sin errores. Si falla, revisa el mensaje antes de tocar codigo:

```bash
npm install --no-audit --no-fund && npm run build && docker compose config -q
```

---

*Reto generado automaticamente por Challenge Generator - Pragma*
