export const getRequiredCypressEnv = (name) => {
  const value = Cypress.env(name);

  if (!value) {
    throw new Error(
      `Falta la variable CYPRESS_${name}. Configurala antes de ejecutar las pruebas.`,
    );
  }

  return String(value);
};
