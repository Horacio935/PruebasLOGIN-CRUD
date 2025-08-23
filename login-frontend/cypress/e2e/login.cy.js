// cypress/e2e/login.cy.js
describe('Login con backend real', () => {
  const baseUrl = 'http://localhost:5173';

  it('muestra error con credenciales incorrectas', () => {
    cy.visit(`${baseUrl}/login`);

    // Usuario real pero password malo
    cy.get('input[autocomplete="username"]').type('horace');
    cy.get('input[autocomplete="current-password"]').type('wrongpass');
    cy.contains('button', /Entrar/i).click();

    // Debe mostrar mensaje de error del backend
    cy.contains(/Usuario o contraseña invalidos/i, { timeout: 5000 }).should('be.visible');
  });

  it('inicia sesión con usuario horace y pass 1234', () => {
    cy.visit(`${baseUrl}/login`);

    cy.get('input[autocomplete="username"]').clear().type('horace');
    cy.get('input[autocomplete="current-password"]').clear().type('1234');
    cy.contains('button', /Entrar/i).click();

    // Verifica redirección
    cy.url({ timeout: 5000 }).should('include', '/dashboard');

    // Verifica sesión guardada en localStorage
    cy.window().then((w) => {
      const u = JSON.parse(w.localStorage.getItem('user') || '{}');
      expect(u.usuario).to.equal('horace');
    });

    // Verifica que el dashboard muestre la sesión
    cy.contains('Sesión:', { timeout: 5000 }).should('be.visible');
    cy.contains('horace').should('be.visible');
  });
});
