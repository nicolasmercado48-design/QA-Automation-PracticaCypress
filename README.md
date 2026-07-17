# Automatización E2E de Zero Bank

Automatización E2E de inicio de sesión exitoso y transferencia de fondos con Cypress, Cucumber/Gherkin y Page Object Model.

## Estructura

```text
cypress/
├── e2e/
│   ├── features/login.feature
│   ├── features/transfer-funds.feature
│   ├── pages/LoginPage.js
│   ├── pages/TransferFundsPage.js
│   ├── step_definitions/login.steps.js
│   └── step_definitions/transfer-funds.steps.js
├── fixtures/transfer.json
└── support/e2e.js
```

## Ejecución

Requisito: Node.js 22, 24 o 26+ (las versiones impares no están soportadas por la versión actual de Cucumber).

```bash
npm ci
npm run cy:run
```

Para ejecutar en modo interactivo:

```bash
npm run cy:open
```

Las credenciales no se guardan en el repositorio. Antes de ejecutar localmente, configurá las variables de entorno.

PowerShell:

```powershell
$env:CYPRESS_ZERO_BANK_USERNAME="tu_usuario"
$env:CYPRESS_ZERO_BANK_PASSWORD="tu_contraseña"
```

Bash:

```bash
export CYPRESS_ZERO_BANK_USERNAME="tu_usuario"
export CYPRESS_ZERO_BANK_PASSWORD="tu_contraseña"
```

### Ejecución por tags

| Alcance | Comando |
|---|---|
| Todos los escenarios | `npm run test:all` |
| Pruebas críticas | `npm run test:smoke` |
| Regresión completa | `npm run test:regression` |
| Login | `npm run test:login` |
| Transferencias | `npm run test:transfer` |

## Selectores inspeccionados

La aplicación no expone atributos `data-testid` en el formulario. Se eligieron los contratos más robustos disponibles:

| Elemento | Selector | Motivo |
|---|---|---|
| Acceso desde inicio | `#signin_button` | ID único y semántico |
| Usuario | `#user_login` | ID único; también existe `name="user_login"` |
| Contraseña | `#user_password` | ID único; también existe `name="user_password"` |
| Enviar | `input[name="submit"]` | No tiene ID; `name` es más estable que clases visuales |
| Resumen de cuenta | `#account_summary_tab` | ID funcional y único |
| Usuario autenticado | `#settingsBox` | ID único del contenedor del menú de sesión |

No se usa XPath ni selectores posicionales.

### Transferencia de fondos

| Elemento | Selector | Motivo |
|---|---|---|
| Navegación Transfer Funds | `#transfer_funds_tab a` | ID funcional del tab; el enlace hijo ejecuta la navegación |
| Cuenta de origen | `#tf_fromAccountId` | ID único del `<select>` |
| Cuenta de destino | `#tf_toAccountId` | ID único del `<select>` |
| Monto | `#tf_amount` | ID único del campo |
| Descripción | `#tf_description` | ID único del campo |
| Continue / Submit | `#btn_submit` | ID único reutilizado por cada pantalla |
| Contenido de transferencia | `#transfer_funds_content` | ID único del flujo |
| Mensaje exitoso | `#transfer_funds_content .alert-success` | Contenedor estable más clase semántica de éxito |

## Decisiones importantes

- El Page Object concentra selectores, acciones y verificaciones propias de la página; los steps conservan el lenguaje de negocio.
- Las credenciales se inyectan mediante `CYPRESS_ZERO_BANK_USERNAME` y `CYPRESS_ZERO_BANK_PASSWORD`; no se guardan en fixtures ni en el workflow.
- La contraseña se escribe con `{ log: false }` para que no aparezca en el Command Log.
- No hay `cy.wait()` fijo. Cypress espera y reintenta automáticamente las condiciones observables mediante `cy.location()` y `.should()`.
- El éxito se valida con dos señales: la ruta protegida y un elemento funcional del resumen de cuentas. Además, se comprueba el usuario mostrado en la sesión.

## Integración continua con GitHub Actions

La integración continua (CI) ejecuta automáticamente la regresión ante cambios del repositorio. Esto permite detectar fallos antes de integrar código en `main` y deja un historial centralizado de resultados.

El workflow `.github/workflows/cypress-regression.yml` se ejecuta:

- ante cada `push` a `main`;
- al abrir, reabrir o actualizar un Pull Request dirigido a `main`;
- manualmente mediante **Actions > Cypress regression > Run workflow**;
- los lunes, miércoles y viernes a las 09:00 de Argentina.

El repositorio debe tener configurados estos GitHub Actions Secrets desde **Settings > Secrets and variables > Actions**:

- `ZERO_BANK_USERNAME`;
- `ZERO_BANK_PASSWORD`.

Por seguridad, GitHub no entrega estos secrets a workflows ejecutados desde Pull Requests provenientes de forks. En esos casos la regresión finalizará con el mensaje claro de variable faltante.

Cada ejecución puede consultarse en la pestaña **Actions** del repositorio. Si Cypress falla, el resumen del job muestra el error y, al final de la ejecución, la sección **Artifacts** ofrece las capturas y videos generados. Los artifacts se conservan durante 14 días.

## Estado actual del entorno objetivo

El 13 de julio de 2026 el formulario y sus selectores pudieron inspeccionarse, pero el envío válido redirigió a `https://zero.webappsecurity.com/auth/accept-certs.html`, donde el servidor respondió con `ERR_SSL_VERSION_OR_CIPHER_MISMATCH`. Esto es una limitación externa del sitio de demostración y puede impedir que el escenario termine aunque la automatización sea correcta. No se agregó ningún escenario negativo ni una excepción que oculte el fallo.
