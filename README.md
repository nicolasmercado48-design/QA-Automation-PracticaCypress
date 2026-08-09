# Automatización E2E de Zero Bank

## Descripción

Proyecto de automatización end-to-end sobre el sitio de práctica
[Zero Bank](http://zero.webappsecurity.com). La suite utiliza Cypress,
Cucumber/Gherkin y Page Object Model para mantener separados los escenarios de
negocio, sus pasos y los selectores de la interfaz.

## Objetivo

Validar los flujos principales y las validaciones observables de Zero Bank
mediante pruebas independientes, repetibles y ejecutables tanto localmente como
en integración continua.

## Tecnologías utilizadas

- Cypress 15.
- Cucumber/Gherkin con `@badeball/cypress-cucumber-preprocessor`.
- ESBuild.
- Page Object Model.
- Allure Report para resultados de ejecución y reportes HTML.
- GitHub Actions.
- Node.js y npm.

## Funcionalidades automatizadas

La cobertura está distribuida entre:

- Login.
- Transfer Funds.
- Pay Bills.
- Account Activity y Find Transactions.
- Feedback.

Incluye flujos exitosos, validaciones de campos obligatorios, credenciales
incorrectas y pruebas de caracterización para defectos conocidos.

## Cantidad total de escenarios

La suite contiene **15 escenarios automatizados**. Todos forman parte de
`@regression`; los flujos principales usan además `@smoke`.

## Estructura principal del proyecto

```text
.
├── .github/
│   └── workflows/
│       └── cypress-regression.yml
├── cypress/
│   ├── e2e/
│   │   ├── features/
│   │   │   ├── account-activity.feature
│   │   │   ├── feedback.feature
│   │   │   ├── login.feature
│   │   │   ├── pay-bills.feature
│   │   │   └── transfer-funds.feature
│   │   ├── pages/
│   │   └── step_definitions/
│   ├── fixtures/
│   └── support/
├── cypress.config.js
├── cypress.env.example.json
├── package.json
└── package-lock.json
```

Los archivos `.feature` describen el comportamiento; los step definitions
traducen cada paso a acciones y los Page Objects concentran selectores,
interacciones y comprobaciones de página.

## Requisitos previos

- Git.
- Node.js **22, 24 o 26+**, según el campo `engines` de `package.json`.
- npm, incluido con Node.js.
- Acceso a Internet.
- Credenciales válidas del sitio Zero Bank.

Verificar las versiones instaladas:

```bash
node --version
npm --version
git --version
```

No se recomienda usar una versión impar de Node.js no contemplada por el
proyecto.

## Instalación paso a paso

1. Clonar el repositorio:

   ```bash
   git clone https://github.com/nicolasmercado48-design/QA-Automation-PracticaCypress.git
   ```

2. Entrar en la carpeta:

   ```bash
   cd QA-Automation-PracticaCypress
   ```

3. Verificar Node.js y npm:

   ```bash
   node --version
   npm --version
   ```

4. Instalar exactamente las versiones resueltas en `package-lock.json`:

   ```bash
   npm ci
   ```

`npm ci` es la opción recomendada para una instalación nueva y para CI. Si se
está desarrollando y es necesario actualizar el lockfile, puede usarse:

```bash
npm install
```

## Configuración de variables de entorno

El archivo real `cypress.env.json` contiene credenciales locales y está
ignorado por Git. Nunca debe subirse al repositorio.

Después de clonar, copiar el archivo de ejemplo:

Windows PowerShell:

```powershell
Copy-Item cypress.env.example.json cypress.env.json
```

Windows CMD:

```cmd
copy cypress.env.example.json cypress.env.json
```

macOS/Linux:

```bash
cp cypress.env.example.json cypress.env.json
```

Editar `cypress.env.json` y reemplazar ambos valores de ejemplo:

```json
{
  "ZERO_BANK_USERNAME": "replace_with_valid_username",
  "ZERO_BANK_PASSWORD": "replace_with_valid_password"
}
```

Cypress también admite las variables de sistema equivalentes
`CYPRESS_ZERO_BANK_USERNAME` y `CYPRESS_ZERO_BANK_PASSWORD`. No escribir
credenciales reales en el README, código, fixtures o workflow.

## Ejecución de pruebas

Todos los comandos deben ejecutarse desde la raíz del proyecto y después de
configurar las credenciales.

## Ejecución en modo interactivo

Abrir Cypress E2E:

```bash
npm run cy:open
```

En la interfaz, elegir un navegador y luego el archivo `.feature` que se desea
ejecutar.

## Ejecución headless

Ejecutar todos los archivos E2E sin interfaz:

```bash
npm run cy:run
```

El alias equivalente disponible en el proyecto es:

```bash
npm run test:all
```

## Ejecución de la regresión completa

Ejecutar los 15 escenarios etiquetados con `@regression`:

```bash
npm run test:regression
```

`npm test` ejecuta la misma regresión:

```bash
npm test
```

## Ejecución por etiquetas o módulos

Los siguientes scripts existen en `package.json`:

| Alcance | Etiqueta | Comando |
|---|---|---|
| Flujos principales | `@smoke` | `npm run test:smoke` |
| Regresión completa | `@regression` | `npm run test:regression` |
| Login | `@login` | `npm run test:login` |
| Transferencias | `@transfer` | `npm run test:transfer` |
| Pago de facturas | `@payBills` | `npm run test:pay-bills` |
| Actividad de cuenta | `@accountActivity` | `npm run test:account-activity` |
| Feedback | `@feedback` | `npm run test:feedback` |

## Reportes Allure

La integración `allure-cypress` genera los datos de cada ejecución en:

```text
allure-results/
```

Antes de la regresión se eliminan los resultados y reportes anteriores para
evitar que distintas ejecuciones se mezclen. Para generar el reporte HTML a
partir de los resultados actuales:

```bash
npm run allure:generate
```

El reporte se crea en:

```text
allure-report/
```

Para visualizarlo mediante el servidor local de Allure:

```bash
npm run allure:open
```

También se puede ejecutar la regresión y generar el reporte en un único paso:

```bash
npm run test:report
```

Las carpetas `allure-results/` y `allure-report/` están ignoradas por Git.

## Capturas y videos

- Videos: `cypress/videos/`.
- Capturas ante fallos: `cypress/screenshots/`.

Ambas funciones están habilitadas en `cypress.config.js`. Estas carpetas son
artefactos de ejecución y están ignoradas por Git.

## Integración continua con GitHub Actions

El workflow `.github/workflows/cypress-regression.yml` instala dependencias con
`npm ci`, ejecuta `npm run test:regression`, genera el reporte Allure y publica
como artifacts separados `allure-report/`, `allure-results/` y las evidencias
de Cypress.

Se ejecuta:

- con cada `push` a `main`;
- al abrir, reabrir o actualizar un pull request hacia `main`;
- manualmente desde **Actions → Cypress regression → Run workflow**;
- según la programación definida en el workflow.

Para una ejecución manual:

1. Abrir la pestaña **Actions** del repositorio.
2. Elegir **Cypress regression**.
3. Seleccionar **Run workflow**.
4. Elegir la rama y confirmar la ejecución.
5. Revisar el job y descargar los artifacts al finalizar.

Los secrets no se entregan a workflows de pull requests provenientes de forks.

## Configuración de GitHub Secrets

Crear estos dos repository secrets, sin el prefijo `CYPRESS_`:

- `ZERO_BANK_USERNAME`
- `ZERO_BANK_PASSWORD`

Ruta:

**Settings → Secrets and variables → Actions → New repository secret**

Crear cada secreto por separado con su valor real. El workflow los expone
durante la ejecución como `CYPRESS_ZERO_BANK_USERNAME` y
`CYPRESS_ZERO_BANK_PASSWORD`; sus valores no deben escribirse en archivos
versionados.

## Defectos conocidos de Zero Bank

Tres escenarios tienen la etiqueta `@knownBug`. Son pruebas de caracterización:
documentan el comportamiento defectuoso real del sitio y no errores del
framework:

- una transferencia con importe `0` llega a la pantalla de verificación con
  `Submit` habilitado;
- una transferencia con importe negativo también llega a verificación con
  `Submit` habilitado;
- un pago sin beneficiario muestra
  `The payment was successfully submitted.`.

Además, el login válido del sitio redirige a un endpoint HTTPS con cifrado
obsoleto. La automatización conserva la sesión real por HTTP para poder validar
las áreas protegidas.

## Solución de problemas frecuentes

### Faltan las credenciales

Si aparece `Falta la variable CYPRESS_ZERO_BANK_USERNAME` o
`CYPRESS_ZERO_BANK_PASSWORD`, confirmar que:

- existe `cypress.env.json`;
- tiene exactamente las claves `ZERO_BANK_USERNAME` y
  `ZERO_BANK_PASSWORD`;
- los valores de ejemplo fueron reemplazados;
- el JSON no contiene comas finales.

### Cypress no está instalado o no abre

Ejecutar nuevamente:

```bash
npm ci
npx cypress verify
```

En Windows, si `npm` está bloqueado por la política de PowerShell, ejecutar los
mismos scripts desde CMD o usar `npm.cmd`.

### Versión de Node.js no soportada

Usar Node.js 22, 24 o 26+. Después de cambiar de versión, volver a ejecutar
`npm ci`.

### El sitio Zero Bank no responde

La base URL es `http://zero.webappsecurity.com`. Es un sitio de práctica
externo; una caída, lentitud o cambio en su contenido puede afectar la suite.
Comprobar el acceso al sitio y reintentar cuando esté disponible.

### No aparece el reporte

Confirmar que `npm run test:regression` haya creado `allure-results/` y luego
ejecutar `npm run allure:generate`. El reporte debe quedar en `allure-report/` y
puede visualizarse con `npm run allure:open`.

## Autor

Nicolás Mercado.
