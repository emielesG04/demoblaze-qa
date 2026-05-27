# demoblaze-qa

> Suite de automatización QA de nivel enterprise para **[demoblaze.com](https://www.demoblaze.com)**.
> Cubre pruebas de API REST con **Karate DSL** y pruebas E2E de UI con **Cypress + Cucumber** aplicando el **Patrón Screenplay**.

---

## Índice

1. [Stack Tecnológico](#stack-tecnológico)
2. [Arquitectura del Repositorio](#arquitectura-del-repositorio)
3. [Prerrequisitos](#prerrequisitos)
4. [Instalación](#instalación)
5. [Estructura del Proyecto](#estructura-del-proyecto)
6. [Patrón Screenplay](#patrón-screenplay)
7. [Ejecución de Pruebas](#ejecución-de-pruebas)
8. [Escenarios Cubiertos](#escenarios-cubiertos)
9. [Datos de Prueba](#datos-de-prueba)
10. [Reportes](#reportes)
11. [Análisis de Código Estático — SonarQube](#análisis-de-código-estático--sonarqube)
12. [Integración CI/CD](#integración-cicd)

---

## Stack Tecnológico

| Capa | Herramienta | Versión | Propósito |
|------|------------|---------|-----------|
| API / Backend | Karate DSL | 1.4.1 | Pruebas de servicios REST |
| API Runner | JUnit 5 | 5.10.2 | Ejecución y reporte de tests Java |
| Build Backend | Maven | 3.8+ | Gestión de dependencias y ciclo de vida |
| UI / Frontend | Cypress | 13.x | Automatización E2E del navegador |
| BDD | Cucumber / Gherkin | — | Escenarios legibles por negocio |
| Preprocessor | @badeball/cypress-cucumber-preprocessor | 21.x | Integración Cypress + Cucumber |
| Patrón diseño | Screenplay Pattern | — | Arquitectura escalable para UI |
| Reportes API | masterthought cucumber-reporting | 5.8.2 | HTML reports del backend |
| Reportes UI | multiple-cucumber-html-reporter | 3.x | HTML reports del frontend |
| Datos dinámicos | @faker-js/faker | 9.x | Generación de datos de prueba aleatorios |
| Calidad de código | SonarQube / SonarCloud | Community | Análisis estático JS + Java |
| Lenguaje API | Java | 11 | Runner + helpers |
| Lenguaje UI | JavaScript (Node 18) | ES2020 | Steps + Screenplay |

---

## Arquitectura del Repositorio

Este proyecto sigue una **arquitectura de monorepo híbrido**: un solo repositorio que alberga dos suites de pruebas tecnológicamente independientes con un árbol de reportes unificado.

```
demoblaze-qa/                        ← Raíz del monorepo
│
├── package.json                     ← Dependencias Node (Cypress)
├── pom.xml                          ← Dependencias Java (Karate)
├── cypress.config.js                ← Configuración Cypress + Cucumber
│
├── backend/                         ← Suite API (Karate + JUnit 5)
│   └── src/test/
│       ├── java/com/demoblaze/
│       │   ├── runners/             ← AuthRunner.java
│       │   └── config/              ← ReportGenerator.java
│       └── resources/
│           ├── features/auth/       ← signup.feature | login.feature
│           ├── tasks/               ← Features reutilizables (@ignore)
│           ├── karate-config.js     ← Config global: baseUrl, helpers
│           └── logback-test.xml     ← Configuración de logs
│
├── frontend/                        ← Suite UI (Cypress + Cucumber)
│   ├── cypress/
│   │   ├── e2e/features/purchase/  ← purchase_flow.feature
│   │   ├── fixtures/               ← purchase_data.json
│   │   └── support/
│   │       ├── screenplay/         ← Patrón Screenplay completo
│   │       │   ├── actors/         ← Actor.js | Buyer.js
│   │       │   ├── tasks/          ← AddProductToCart, ViewCart...
│   │       │   ├── interactions/   ← Click, Fill, Navigate, WaitFor
│   │       │   ├── questions/      ← TheCart, TheConfirmation
│   │       │   └── ui/             ← HomePage, CartPage, CheckoutModal
│   │       └── step-definitions/   ← purchaseSteps.js
│   └── scripts/
│       └── generate-report.js      ← Generador de reporte HTML
│
└── reports/
    ├── backend/                     ← Karate JSON + HTML report
    └── frontend/                    ← Cucumber JSON + HTML report
```

---

## Prerrequisitos

Antes de instalar el proyecto, asegúrate de tener:

| Herramienta | Versión mínima | Verificación |
|-------------|---------------|--------------|
| Java JDK | 11 | `java -version` |
| Apache Maven | 3.8 | `mvn -version` |
| Node.js | 18 LTS | `node -version` |
| npm | 8 | `npm -version` |
| Google Chrome | Cualquier reciente | (para Cypress headed) |
| Docker | 20+ | `docker -v` (opcional, para SonarQube local) |

> **Tip:** Usa [SDKMAN](https://sdkman.io/) para gestionar versiones de Java/Maven y [nvm](https://github.com/nvm-sh/nvm) para Node.

---

## Instalación

### 1. Clonar el repositorio

```bash
git clone <url-del-repositorio>
cd demoblaze-qa
```

### 2. Instalar dependencias Frontend (Node)

```bash
npm install
```

### 3. Verificar dependencias Backend (Maven)

Maven descarga las dependencias automáticamente en la primera ejecución. Para forzarlo:

```bash
mvn dependency:resolve -q
```

### 4. Verificar instalación de Cypress

```bash
npx cypress verify
```

---

## Estructura del Proyecto

### Backend — Karate DSL

Karate usa su propio DSL en los archivos `.feature`, eliminando la necesidad de step definitions Java tradicionales.

```
resources/
├── karate-config.js          # Configuración global por ambiente
│                             # Define: baseUrl, encodeBase64()
│
├── features/auth/
│   ├── signup.feature        # Escenarios de registro de usuario
│   └── login.feature         # Escenarios de autenticación
│
└── tasks/
    └── setup-test-user.feature  # Feature reutilizable (llamada con `call`)
                                 # Requiere: setupUsername, setupPassword
```

**Ejecución por ambiente** mediante perfiles Maven:

| Perfil | Activación |
|--------|-----------|
| `dev` (default) | `mvn test` |
| `staging` | `mvn test -Pstaging` |

**Runner principal** (`AuthRunner.java`):

```
┌─────────────────────────────────────────────┐
│             AuthRunner.java                  │
├──────────────────────┬──────────────────────┤
│   IDE (individual)   │   CI (paralelo)      │
│                      │                      │
│ @Karate.Test         │ @Test                │
│ signupTests()        │ runAllInParallel()   │
│ loginTests()         │ → 2 threads          │
│                      │ → JSON output        │
│                      │ → HTML report        │
└──────────────────────┴──────────────────────┘
```

---

### Frontend — Screenplay Pattern

#### ¿Por qué Screenplay?

El patrón Screenplay organiza las pruebas en torno a **roles y responsabilidades** en lugar de páginas, haciendo el código más expresivo, mantenible y escalable:

```
┌──────────┐   attemptsTo()   ┌───────────────┐   performAs()   ┌────────────────┐
│          │ ──────────────▶  │     TASK      │ ─────────────▶  │  INTERACTION   │
│  ACTOR   │                  │               │                  │                │
│  Buyer   │   asks()         │ AddToCart     │  Click.on()      │ cy.get().click │
│          │ ──────────────▶  │ ViewCart      │  Fill.field()    │ cy.get().type  │
└──────────┘                  │ FillForm      │  Navigate.to()   │ cy.visit()     │
                              │ CompletePurch │  WaitFor.visible │ cy.should()    │
                              └───────────────┘                  └────────────────┘
                                                                          │
                              ┌────────────────┐                          │
                              │    QUESTION    │  answeredBy()            │
                              │                │ ◀────────────────────────┘
                              │ TheCart        │  cy.should('contain')
                              │ TheConfirmation│  cy.should('be.visible')
                              └────────────────┘
```

#### Capas y responsabilidades

| Capa | Archivo(s) | Responsabilidad |
|------|-----------|-----------------|
| **Actor** | `Buyer.js`, `Actor.js` | Orquesta tasks y preguntas. Nunca toca Cypress directamente |
| **Task** | `AddProductToCart.js`, `ViewCart.js`, `FillPurchaseForm.js`, `CompletePurchase.js` | Flujo de negocio compuesto de varias interacciones |
| **Interaction** | `Click.js`, `Fill.js`, `Navigate.js`, `WaitFor.js` | Un único comando Cypress. Reutilizable en cualquier Task |
| **Question** | `TheCart.js`, `TheConfirmation.js` | Aserciones sobre el estado observable del sistema |
| **UI** | `HomePage.js`, `CartPage.js`, `CheckoutModal.js` | Mapa de selectores CSS. Cero lógica. Un cambio de selector = un archivo |

---

## Ejecución de Pruebas

### Backend — Karate

```bash
# Ejecutar todos los tests de API
mvn test

# Ejecutar solo escenarios @smoke
mvn test -Dkarate.options="--tags @smoke"

# Ejecutar solo feature de signup
mvn test -Dkarate.options="--tags @signup"

# Ejecutar solo feature de login
mvn test -Dkarate.options="--tags @login"

# Ejecutar en ambiente staging
mvn test -Pstaging

# Limpiar y ejecutar (recomendado en CI)
mvn clean test
```

### Frontend — Cypress + Cucumber

```bash
# Instalar dependencias (primera vez)
npm install

# Ejecutar E2E en modo headless (CI)
npm run test:frontend

# Abrir Cypress Test Runner (desarrollo)
npm run test:frontend:open

# Ejecutar con navegador visible
npm run test:frontend:headed

# Ejecutar solo escenarios @smoke
npx cypress run --env tags=@smoke

# Generar reporte HTML tras la ejecución
npm run report:frontend
```

### Suite Completa (Backend + Frontend)

```bash
# Ejecutar ambas suites secuencialmente
npm run test:all

# Limpiar artifacts generados
npm run clean
```

---

## Escenarios Cubiertos

### API — Backend (Karate)

#### `signup.feature` — Registro de usuarios

| # | Tag | Escenario | Entrada | Salida esperada |
|---|-----|-----------|---------|----------------|
| 1 | `@new-user` | Crear un nuevo usuario al registrarse | `username` único + `password` (base64) | HTTP 200 · body: `null` |
| 2 | `@duplicate-user` | Intentar crear un usuario ya existente | Mismo `username` en dos llamadas consecutivas | HTTP 200 · body: `"User already exist."` |

#### `login.feature` — Autenticación

| # | Tag | Escenario | Entrada | Salida esperada |
|---|-----|-----------|---------|----------------|
| 3 | `@login-success` | Usuario y contraseña correcta | Credenciales del usuario creado en Background | HTTP 200 · body contiene `"Auth_token:"` |
| 4 | `@login-failure` | Usuario y contraseña incorrecta | `username` válido + `password` incorrecto | HTTP 200 · body: `"Wrong password."` |

> **Aislamiento:** cada escenario de `login.feature` crea su propio usuario en el `Background` usando `currentTimeMillis()` para garantizar unicidad.

---

### E2E — Frontend (Cypress + Cucumber)

#### `purchase_flow.feature` — Flujo de compra

| # | Tag | Paso | Acción | Validación |
|---|-----|------|--------|-----------|
| 1 | `@smoke` | Background | Navegar a home | Productos visibles (`card-title` > 0) |
| 2 | | When | Agregar "Samsung galaxy s6" al carrito | Alert `"Product added"` recibido |
| 3 | | And | Agregar "Nokia lumia 1520" al carrito | Alert `"Product added"` recibido |
| 4 | | And | Navegar al carrito | Tabla `#tbodyid` visible con ≥ 1 fila |
| 5 | | Then | Verificar producto 1 en carrito | `#tbodyid` contiene "Samsung galaxy s6" |
| 6 | | And | Verificar producto 2 en carrito | `#tbodyid` contiene "Nokia lumia 1520" |
| 7 | | When | Completar formulario de compra | Modal `#orderModal` visible y todos los campos completados |
| 8 | | And | Finalizar la compra | SweetAlert `.sweet-alert` visible |
| 9 | | Then | Confirmar mensaje de éxito | `h2` contiene `"Thank you for your purchase!"` |

---

## Datos de Prueba

### Frontend — `frontend/cypress/fixtures/purchase_data.json`

```json
{
  "buyer": {
    "name":       "John Doe",
    "country":    "Colombia",
    "city":       "Bogota",
    "creditCard": "4111111111111111",
    "month":      "05",
    "year":       "2026"
  },
  "products": [
    "Samsung galaxy s6",
    "Nokia lumia 1520"
  ]
}
```

Para cambiar los datos de prueba, edita únicamente este archivo. No se requiere modificar ningún step definition ni feature.

### Backend — `backend/src/test/resources/karate-config.js`

| Variable | Valor | Descripción |
|----------|-------|-------------|
| `baseUrl` | `https://api.demoblaze.com` | URL base para todos los endpoints |
| `encodeBase64` | función Java | Codifica el password en Base64 como requiere la API |
| `connectTimeout` | 5000 ms | Timeout de conexión |
| `readTimeout` | 10000 ms | Timeout de lectura |

Las passwords en los tests se generan dinámicamente:

```javascript
// En karate-config.js — disponible globalmente
encodeBase64: function(s) {
  return java.util.Base64.getEncoder().encodeToString(s.getBytes('UTF-8'))
}

// Uso en feature files
* def password = encodeBase64('TestPass123!')
```

---

## Reportes

### Backend (Karate + masterthought)

Karate genera dos niveles de reporte automáticamente:

| Tipo | Ruta | Descripción |
|------|------|-------------|
| Karate HTML nativo | `target/karate-reports/karate-summary.html` | Generado automáticamente por Karate |
| masterthought HTML | `reports/backend/html/index.html` | Generado por `ReportGenerator.java` tras `runAllInParallel()` |
| JSON (para CI) | `reports/backend/*.json` | Fuente para el reporte masterthought |

```bash
# El reporte se genera automáticamente al correr:
mvn test

# Abrir reporte nativo de Karate
open target/karate-reports/karate-summary.html
```

### Frontend (Cucumber HTML Reporter)

| Tipo | Ruta | Descripción |
|------|------|-------------|
| Cucumber JSON | `reports/frontend/cucumber-report.json` | Generado por el preprocessor |
| HTML enriquecido | `reports/frontend/html/index.html` | Generado con `npm run report:frontend` |
| Screenshots | `frontend/cypress/screenshots/` | Capturados automáticamente en fallos |

```bash
# 1. Ejecutar tests (genera el JSON)
npm run test:frontend

# 2. Generar reporte HTML
npm run report:frontend

# 3. Abrir reporte
open reports/frontend/html/index.html
```

---

## Análisis de Código Estático — SonarQube

SonarQube analiza la calidad del código de ambas capas del proyecto:

| Capa | Archivos analizados | Métricas clave |
|------|---------------------|----------------|
| JavaScript (Screenplay) | `actors/`, `tasks/`, `interactions/`, `questions/`, `ui/` | Code smells, duplicaciones, complejidad cognitiva |
| Java (Karate) | `AuthRunner.java`, `ReportGenerator.java` | Bugs, vulnerabilidades, deuda técnica |

---

### Opción A — SonarQube local con Docker (recomendado para desarrollo)

#### 1. Levantar SonarQube

```bash
docker compose -f docker-compose.sonar.yml up -d
```

Espera ~60 segundos hasta que el servidor esté listo, luego accede a:

```
URL:      http://localhost:9000
Usuario:  admin
Password: admin  (te pedirá cambiarlo en el primer login)
```

#### 2. Crear el proyecto en SonarQube

```
New Project → Manually → Project key: demoblaze-qa → Set Up
Generate token → copia el token generado
```

#### 3. Compilar el bytecode Java (requerido por el scanner)

```bash
mvn test-compile -q
```

#### 4. Ejecutar el análisis

**Frontend (JavaScript — sonar-scanner via npm):**

```bash
# Pasa el token como variable de entorno
SONAR_TOKEN=<tu-token> npm run sonar

# O directamente con parámetro
npm run sonar -- -Dsonar.token=<tu-token>
```

**Backend (Java — Maven plugin):**

```bash
mvn sonar:sonar -Dsonar.token=<tu-token>
```

**Análisis completo (ambas capas):**

```bash
# 1. Backend Java
mvn test-compile sonar:sonar -Dsonar.token=<tu-token>

# 2. Frontend JavaScript
SONAR_TOKEN=<tu-token> npm run sonar
```

#### 5. Ver resultados

```
http://localhost:9000/dashboard?id=demoblaze-qa
```

---

### Opción B — SonarCloud (análisis en la nube, gratis para repositorios públicos)

#### 1. Configurar organización

```
1. Ir a https://sonarcloud.io → Login con GitHub
2. Importar el repositorio demoblaze-qa
3. Copiar la organization key generada
```

#### 2. Ajustar `sonar-project.properties`

```properties
# Cambiar estas dos líneas:
sonar.host.url=https://sonarcloud.io
sonar.organization=<tu-organization-key>
```

#### 3. Ejecutar análisis

```bash
SONAR_TOKEN=<tu-sonarcloud-token> npm run sonar:ci
```

---

### Qué analiza SonarQube en este proyecto

```
demoblaze-qa/
│
├── frontend/cypress/support/       ← Analizado (JavaScript)
│   ├── screenplay/actors/          ✓ Complejidad, duplicación
│   ├── screenplay/tasks/           ✓ Code smells, cognitive complexity
│   ├── screenplay/interactions/    ✓ Reutilización, mantenibilidad
│   ├── screenplay/questions/       ✓ Claridad de aserciones
│   ├── screenplay/ui/              ✓ Consistencia de selectores
│   └── step-definitions/           ✓ Acoplamiento de pasos
│
└── backend/src/test/java/          ← Analizado (Java)
    ├── runners/AuthRunner.java      ✓ Bugs, vulnerabilidades
    └── config/ReportGenerator.java  ✓ Manejo de excepciones, I/O
```

> Los archivos `.feature` (Gherkin) y `fixtures/` están excluidos del análisis — son datos de prueba, no código.

---

### Quality Gate — métricas controladas

| Métrica | Umbral recomendado |
|---------|-------------------|
| Bugs | 0 |
| Vulnerabilidades | 0 |
| Security Hotspots revisados | 100% |
| Code Smells | < 10 |
| Duplicación de código | < 3% |
| Complejidad cognitiva | < 15 por función |

---

### Detener SonarQube local

```bash
docker compose -f docker-compose.sonar.yml down

# Eliminar también los volúmenes (borra los datos)
docker compose -f docker-compose.sonar.yml down -v
```

---

El proyecto está listo para integrarse en cualquier pipeline. Ejemplo con **GitHub Actions**:

```yaml
# .github/workflows/qa-suite.yml
name: QA Automation Suite

on: [push, pull_request]

jobs:
  backend-tests:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-java@v4
        with:
          java-version: '11'
          distribution: 'temurin'
      - name: Run Karate API Tests
        run: mvn clean test
      - name: Upload Backend Report
        uses: actions/upload-artifact@v4
        with:
          name: karate-report
          path: reports/backend/html/

  frontend-tests:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: '18'
      - name: Install Dependencies
        run: npm ci
      - name: Run Cypress E2E Tests
        run: npm run test:frontend
      - name: Generate HTML Report
        run: npm run report:frontend
      - name: Upload Frontend Report
        uses: actions/upload-artifact@v4
        with:
          name: cypress-report
          path: reports/frontend/html/
      - name: Upload Screenshots on Failure
        if: failure()
        uses: actions/upload-artifact@v4
        with:
          name: cypress-screenshots
          path: frontend/cypress/screenshots/

  sonar-analysis:
    runs-on: ubuntu-latest
    needs: [backend-tests, frontend-tests]
    steps:
      - uses: actions/checkout@v4
        with:
          fetch-depth: 0
      - uses: actions/setup-java@v4
        with:
          java-version: '11'
          distribution: 'temurin'
      - uses: actions/setup-node@v4
        with:
          node-version: '18'
      - name: Compile Java sources
        run: mvn test-compile -q
      - name: Install Node dependencies
        run: npm ci
      - name: SonarCloud Analysis — Java
        run: mvn sonar:sonar -Dsonar.token=${{ secrets.SONAR_TOKEN }}
      - name: SonarCloud Analysis — JavaScript
        run: npm run sonar:ci
        env:
          SONAR_TOKEN: ${{ secrets.SONAR_TOKEN }}
```

> **Secret requerido:** agrega `SONAR_TOKEN` en `Settings → Secrets → Actions` de tu repositorio GitHub.

### Ejecución por tags en CI

```bash
# Solo escenarios de humo (pipeline rápido)
mvn test -Dkarate.options="--tags @smoke"
npx cypress run --env tags=@smoke

# Suite completa de regresión
mvn clean test
npm run test:all
```

---

## Tecnologías y Referencias

| Recurso | URL |
|---------|-----|
| Karate DSL Docs | https://karatelabs.github.io/karate |
| Cypress Docs | https://docs.cypress.io |
| Cucumber Preprocessor | https://github.com/badeball/cypress-cucumber-preprocessor |
| Screenplay Pattern | https://serenity-js.org/handbook/design/screenplay-pattern |
| Aplicación bajo prueba | https://www.demoblaze.com |
| API bajo prueba | https://api.demoblaze.com |

---

## Reporte

## 📊 Reportes y Evidencias de Ejecución

El proyecto genera reportes automáticos tras cada ciclo de pruebas. Las capturas de pantalla, logs y reportes interactivos están centralizados en el directorio [`/evidencias`](./evidencias).

### 🟢 Evidencias de Servicios (Backend - Karate DSL)
Muestra el estado de salud de los endpoints, contratos de las APIs y tiempos de respuesta.

<img src="https://github.com/user-attachments/assets/ca83cdc2-63b8-4641-9a91-0effcdc29e88" width="100%" alt="Reporte de Ejecución - Servicios API" />

---

### 🌐 Evidencias Web (Frontend - Cucumber E2E)
Muestra el flujo de navegación de la interfaz de usuario, incluyendo las validaciones del carrito de compras.

<img src="https://github.com/user-attachments/assets/8b679ee2-785d-4e52-b4ea-90886b01ff30" width="100%" alt="Reporte de Ejecución - Frontend Web" />
---

# 📖 Documentación del Proyecto

Este repositorio implementa una estrategia de pruebas híbrida que valida de manera integral tanto la capa de servicios (API) como la capa de interfaz de usuario (E2E Web). 

Toda la arquitectura de pruebas, el análisis de cobertura y el estado de la certificación se encuentran centralizados en el siguiente documento maestro:

### 📄 [Informe Técnico de Calidad - DemoBlaze](./documentos/informe_tecnico_calidad_demoblaze.pdf)

Al consultar este informe, encontrará el desglose detallado de los siguientes componentes:
*   **Estrategia de Automatización:** Fundamentos teóricos y técnicos de la integración de Karate DSL (Backend) y Cucumber (Frontend).
*   **Métricas de Ejecución:** Resultados cuantitativos de los *test runs*, incluyendo tasas de éxito, fallos técnicos y análisis de regresión.
*   **Gobierno de Datos y Bugs:** Reporte extendido del defecto estructural de contratos (`BUG-001`) y el plan de acción para la mitigación de riesgos.
*   **Plan de Certificación:** Criterios de aceptación (*Definition of Done*) y requerimientos obligatorios para la promoción a entornos productivos.

> 💡 *Nota: Se recomienda revisar este documento antes de realizar cualquier modificación en el pipeline de Integración Continua (CI/CD) para comprender los umbrales de calidad requeridos.*
