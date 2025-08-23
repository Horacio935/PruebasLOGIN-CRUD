// Limpia storage entre tests, opcional
Cypress.on('test:before:run', () => {
  window.localStorage?.clear?.();
  window.sessionStorage?.clear?.();
});
