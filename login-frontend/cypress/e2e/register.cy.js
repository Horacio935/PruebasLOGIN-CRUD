// cypress/e2e/register.cy.js
describe('Registro con backend real', () => {
  const baseUrl = 'http://localhost:5173';

  const nombres = ['Carlos', 'Maria', 'Luis', 'Ana', 'Jorge', 'Sofia', 'Pedro', 'Elena'];
  const apellidos = ['Perez', 'Gomez', 'Lopez', 'Hernandez', 'Martinez', 'Diaz', 'Torres', 'Ramirez'];

  const pickRandom = (arr) => arr[Math.floor(Math.random() * arr.length)];
  const randomUserData = () => {
    const nombre = pickRandom(nombres);
    const apellido = pickRandom(apellidos);
    const usuario = `${nombre.toLowerCase()}.${apellido.toLowerCase()}${Math.floor(Math.random() * 1000)}`;
    return { nombre, apellido, usuario };
  };

  it('muestra error si la contraseña es menor a 6 caracteres', () => {
    cy.visit(`${baseUrl}/register`);

    const { nombre, apellido, usuario } = randomUserData();

    cy.get('input[name="nombre"]').type(nombre);
    cy.get('input[name="apellido"]').type(apellido);
    cy.get('input[name="usuario"]').type(usuario);
    cy.get('input[name="contrasena"]').type('1234');   // 4 chars
    cy.get('input[name="confirmar"]').type('1234');

    cy.contains('button', /Registrarme/i).click();

    cy.contains(/La contraseña debe tener al menos 6 caracteres/i, { timeout: 5000 })
      .should('be.visible');
  });

  it('crea usuario correctamente con contraseña de 6 caracteres', () => {
    cy.visit(`${baseUrl}/register`);

    const { nombre, apellido, usuario } = randomUserData();
    const pass = '123456'; // fija de 6

    cy.get('input[name="nombre"]').type(nombre);
    cy.get('input[name="apellido"]').type(apellido);
    cy.get('input[name="usuario"]').type(usuario);
    cy.get('input[name="contrasena"]').type(pass);
    cy.get('input[name="confirmar"]').type(pass);

    cy.contains('button', /Registrarme/i).click();

    cy.url({ timeout: 5000 }).should('include', '/login');
    cy.contains(`Usuario ${usuario} creado correctamente`, { timeout: 5000 })
      .should('be.visible');
  });
});
