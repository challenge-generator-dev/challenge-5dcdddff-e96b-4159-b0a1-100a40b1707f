# AGENTS.md

Instrucciones para el agente de IA que abra este repositorio (Claude Code, Cursor, Codex, Copilot, Gemini). Se cargan solas: no hay que pegar nada en ningun chat.

## Que es este repositorio

Es el codigo base de un reto de aprendizaje de Pragma: **Implementación de CRUD de productos en DynamoDB con Express**.

| | |
|---|---|
| Tema | CRUD de productos con Express y DynamoDB |
| Nivel | advanced-l2 |
| Chapter | Backend |
| Especialidad | Node |
| Stack | TypeScript / Express 4 |
| Patron arquitectonico | Arquitectura hexagonal pragmática: dominio y casos de uso en el núcleo, puerto HTTP de entrada con Express, adaptadores de salida para DynamoDB y generación de identidad, y composición de dependencias en app.ts. |
| Tiempo estimado | 8 horas |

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

## Receta del stack

Esqueleto obligatorio:

- `package.json y tsconfig.json en la raiz`
- `src/main.ts como bootstrap`
- `src/domain con entidades y puertos`
- `src/application con casos de uso`
- `src/infrastructure con repositorios y controller`
- `Express como framework (vinculante: no mezcles otro framework del mismo ecosistema)`

Trampas conocidas:

- No inventes versiones de npm. Usa rango con caret (`^5.7.2`) sobre una version que exista, o deja que el paquete la resuelva. Una version inexistente (ej. `@types/react-router-dom@6.19.0`) hace fallar `npm install` con ETARGET y el proyecto no instala.
- Los paquetes `@types/*` solo hacen falta para librerias que no traen sus propios tipos. React Router, NestJS y Prisma ya los traen: agregar `@types/` de esos rompe o sobra.
- El `tsconfig.json` es obligatorio: sin el, `tsc` no sabe que compilar.

Dependencias:

- @aws-sdk/client-dynamodb 3.1190.0
- @aws-sdk/lib-dynamodb 3.1190.0
- @types/supertest 6.0.3
- dotenv 18.0.10
- express 4.22.3
- @types/express 4.17.25
- @types/node 22.20.5
- typescript 5.7.3
- jest 29.7.0
- ts-jest 29.2.5
- @types/jest 29.5.14

## Tu tarea

Dejar este proyecto en estado **verificable**: que el comando de verificacion corra sin errores. Escribi los archivos en disco, en este repositorio. No generes ZIPs ni archivos adjuntos.

En orden:

1. Segui el orden de arranque del mapa de componentes (infraestructura local primero) y corre `npm install --no-audit --no-fund && npm run build && docker compose config -q` desde la raiz: mira que falla.
2. Completa lo que falte de la lista de abajo: manifiesto de dependencias, punto de entrada, capa de interfaz y las capas del patron declarado.
3. Arregla SOLO los errores que impiden compilar o arrancar.
4. Volve a correr `npm install --no-audit --no-fund && npm run build && docker compose config -q` hasta que pase.
5. Pará ahí.

## Regla dura: las fases son trabajo del humano

**PROHIBIDO implementar los entregables de las fases.** El valor del reto esta en que la persona los resuelva. Tu trabajo es que tenga un proyecto que arranca; el hueco pedagogico se queda como esta.

No resuelvas nada de esto:

- **Fase 1 — Configuración inicial y creación de la API**: Proyecto configurado con Express y DynamoDB, y rutas básicas para CRUD de productos.
- **Fase 2 — Implementación de operaciones CRUD**: Operaciones CRUD de productos implementadas y funcionando sobre DynamoDB.
- **Fase 3 — Pruebas unitarias con Jest**: Pruebas unitarias implementadas y ejecutadas con éxito para las operaciones CRUD de productos.

Distincion operativa:

- **Arreglar** (si): import faltante, tipo que no existe, dependencia sin declarar, error de sintaxis, archivo referenciado que no existe.
- **No tocar** (no): logica de negocio incompleta, validaciones ausentes, secretos hardcodeados, APIs deprecadas que funcionan, concurrencia insegura, patrones mejorables. Eso es lo que la persona tiene que encontrar.

## Superficie de practica (NO completes)

Estos archivos SON el ejercicio de la persona. No los implementes; deja stubs. No toques la logica que el reto pide completar.

- [ ] `src/application/validation/product-input-validator.ts` — La pieza p1 (fase f1) vive aqui: este archivo es su unico dueno (blueprint v2).
- [ ] `src/infrastructure/http/product-http-adapter.ts` — La pieza p2 (fase f1) vive aqui: este archivo es su unico dueno (blueprint v2).
- [ ] `src/infrastructure/persistence/dynamodb/dynamo-product-repository.ts` — La pieza p3 (fase f2) vive aqui: este archivo es su unico dueno (blueprint v2).
- [ ] `src/application/services/product-service.ts` — La pieza p4 (fase f3) vive aqui: este archivo es su unico dueno (blueprint v2).

## Mapa de fases

La **Fase 0** es clonar el repositorio, instalar dependencias y correr las pruebas de aceptacion: todas fallan porque la logica de cada pieza esta pendiente.

| Fase | Pieza (skill) | Archivo:simbolo | Criterios | Prueba | Comando |
|------|---------------|-----------------|-----------|--------|---------|
| f1 — Configuración inicial y creación de la API | Validación y normalización de entradas en el núcleo | `src/application/validation/product-input-validator.ts:ProductInputValidator` | El proyecto arranca con Express y obtiene la configuración de DynamoDB desde el entorno, sin credenciales embebidas.; ProductHttpAdapter registra las rutas CRUD de productos y delega en ProductCrudPort sin implementar reglas de negocio.; ProductInputValidator acepta entradas válidas y rechaza datos de creación, actualización o identificadores inválidos antes de cualquier persistencia. | `src/acceptance/f1.test.ts` | `npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f1.test.ts` |
| f1 — Configuración inicial y creación de la API | Exposición HTTP delgada sobre puertos de aplicación | `src/infrastructure/http/product-http-adapter.ts:ProductHttpAdapter` | El proyecto arranca con Express y obtiene la configuración de DynamoDB desde el entorno, sin credenciales embebidas.; ProductHttpAdapter registra las rutas CRUD de productos y delega en ProductCrudPort sin implementar reglas de negocio.; ProductInputValidator acepta entradas válidas y rechaza datos de creación, actualización o identificadores inválidos antes de cualquier persistencia. | `src/acceptance/f1.test.ts` | `npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f1.test.ts` |
| f2 — Implementación de operaciones CRUD | Persistencia CRUD y mapeo de ítems DynamoDB | `src/infrastructure/persistence/dynamodb/dynamo-product-repository.ts:DynamoProductRepository` | DynamoProductRepository implementa create, findById, list, update y delete usando un DynamoDBDocumentClient inyectado.; El repositorio conserva el mapeo entre Product y el ítem persistido y devuelve null cuando una consulta no encuentra el producto.; Los fallos condicionales o de comunicación del cliente DynamoDB se propagan como errores y nunca como operaciones exitosas. | `src/acceptance/f2.test.ts` | `npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f2.test.ts` |
| f3 — Pruebas unitarias con Jest | Orquestación CRUD comprobable mediante puertos y dobles | `src/application/services/product-service.ts:ProductService` | La suite Jest ejercita create, list, getById, update y delete mediante ProductService y dobles de sus puertos.; Las pruebas cubren producto inexistente, entrada inválida y fallo del repositorio, verificando también que no se produzcan escrituras indebidas.; Las pruebas unitarias no abren puertos HTTP ni realizan llamadas reales a DynamoDB.; ProductService implementa ProductCrudPort para integrarse con el adaptador HTTP construido en f1. | `src/acceptance/f3.test.ts` | `npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f3.test.ts` |

## Pruebas de aceptacion y ubicacion de la logica

Las pruebas de aceptacion (columna "Prueba" de la tabla) son de **solo lectura**: definen que significa "listo". No las edites, no las borres y no les agregues `skip`; lo que se resuelve es el codigo de cada pieza.

La logica de cada pieza va en su archivo; no la muevas a otro.

## Lo que falta y tenes que completar

No se detectaron huecos: estan los archivos declarados, el boilerplate del stack y ninguna referencia quedo colgando. Igual corre el comando de verificacion — que los archivos existan no garantiza que compilen.

### Presentes (29)

- `package.json`
- `tsconfig.json`
- `src/domain/models/product.ts`
- `src/application/dto/product-inputs.ts`
- `src/domain/errors/validation-error.ts`
- `src/domain/errors/product-not-found-error.ts`
- `src/domain/errors/duplicate-product-name-error.ts`
- `src/domain/ports/product-repository.ts`
- `src/application/validation/product-input-validator.ts`
- `src/infrastructure/http/product-http-adapter.ts`
- `src/infrastructure/persistence/dynamodb/dynamo-product-repository.ts`
- `src/application/services/product-service.ts`
- `src/acceptance/f1.test.ts`
- `src/acceptance/f2.test.ts`
- `src/acceptance/f3.test.ts`
- `src/application/ports/product-crud-port.ts`
- `src/application/ports/product-validation-port.ts`
- `src/application/ports/id-generator-port.ts`
- `src/infrastructure/id/uuid-id-generator.ts`
- `src/infrastructure/persistence/dynamodb/product-item.ts`
- `src/infrastructure/config/environment.ts`
- `src/infrastructure/persistence/dynamodb/dynamodb-client.ts`
- `src/infrastructure/http/error-handler.ts`
- `src/main.ts`
- `src/app.ts`
- `src/server.ts`
- `docker-compose.yml`
- `infra-local/README.md`
- `infra-local/dynamodb/create-tables.sh`

### Capas del patron declarado

Son las capas que la propuesta arquitectonica plantea, marcadas segun existan hoy en el repo. Orientan donde poner el codigo nuevo; no son una condicion para compilar.

- `src` (presente)
- `src/domain/models` (presente)
- `src/domain/ports` (presente)
- `src/domain/errors` (presente)
- `src/application/dto` (presente)
- `src/application/ports` (presente)
- `src/application/validation` (presente)
- `src/application/services` (presente)
- `src/infrastructure/config` (presente)
- `src/infrastructure/http` (presente)
- `src/infrastructure/id` (presente)
- `src/infrastructure/persistence/dynamodb` (presente)
- `src/__tests__` (ausente)

## Verificacion

```bash
npm install --no-audit --no-fund && npm run build && docker compose config -q
```

El comando tiene que pasar SIN implementar los archivos de la superficie de practica: solo andamiaje.

Ese comando pasando es la definicion de "terminado" para vos.

## Convenciones que tenes que respetar

- Un solo ecosistema: no declares librerias de otro lenguaje ni mezcles gestores de paquetes.
- Toda libreria que uses tiene que estar declarada en el manifiesto de dependencias.
- Todo import declarado tiene que usarse; todo tipo usado tiene que existir o venir de una dependencia declarada.
- Cada componente vive en su carpeta: instala y compila dentro de ella, y no muevas archivos entre componentes.
- Respeta los contratos entre componentes (endpoints, topics) tal como estan declarados en el mapa de componentes.
- El patron es **Arquitectura hexagonal pragmática: dominio y casos de uso en el núcleo, puerto HTTP de entrada con Express, adaptadores de salida para DynamoDB y generación de identidad, y composición de dependencias en app.ts.**: los contratos (interfaces, puertos) los define la capa interna y los implementa la externa, nunca al revés.
- Los archivos que crees llevan implementacion real, no stubs: sin `TODO`, sin cuerpos vacios, sin `// getters y setters`.

## Contexto del candidato

Sirve para calibrar el nivel del codigo, no para resolver las fases.

- Perfil: Chapter Backend, Especialidad Desarrollador, Tecnología Node, Advanced L2
- Brecha que el reto ataca: CRUD de productos en DynamoDB expuesto por una API REST con Express y pruebas con Jest (corrida e2e c2-3)
- Mision: Persistir y consultar productos

---

*Generado por Challenge Generator — Pragma. `README.md` tiene el enunciado completo del reto para la persona. `PROMPT_MEJORA.md` es la variante para pegar en un chat, si se prefiere ese flujo.*
