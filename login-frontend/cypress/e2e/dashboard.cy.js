// cypress/e2e/dashboard.cy.js
describe('Dashboard con backend real', () => {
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

  const loginAsHorace = () => {
    cy.visit(`${baseUrl}/login`);
    cy.get('input[autocomplete="username"]').clear().type('horace');
    cy.get('input[autocomplete="current-password"]').clear().type('1234');
    cy.contains('button', /Entrar/i).click();
    cy.url({ timeout: 8000 }).should('include', '/dashboard');
  };

  const waitForUsersLoaded = () => {
    // Cuando hay usuarios, debe aparecer al menos un boton "Editar"
    cy.contains('button', /Editar/i, { timeout: 10000 }).should('be.visible');
  };

  beforeEach(() => {
    loginAsHorace();
    waitForUsersLoaded();
  });

  it('edita el ultimo registro con datos reales', () => {
    cy.get('tbody tr').last().as('lastRow');

    // Captura ID para verificar la misma fila luego
    cy.get('@lastRow').within(() => {
      cy.get('td').eq(0).invoke('text').then((txt) => {
        cy.wrap(txt.trim()).as('rowId');
      });
    });

    const { nombre, apellido, usuario } = randomUserData();

    cy.get('@lastRow').within(() => {
      cy.contains('button', /Editar/i).click();
      cy.get('input[name="nombre"]').clear().type(nombre);
      cy.get('input[name="apellido"]').clear().type(apellido);
      cy.get('input[name="usuario"]').clear().type(usuario);
      cy.contains('button', /Guardar/i).click();
    });

    // Verificar que la fila con ese ID ahora muestra los nuevos datos
    cy.get('@rowId').then((id) => {
      const rowRegex = new RegExp(`^\\s*${id}\\s*`);
      cy.contains('tbody tr', rowRegex, { timeout: 8000 })
        .should('be.visible')
        .within(() => {
          cy.get('td').eq(1).should('have.text', nombre);
          cy.get('td').eq(2).should('have.text', apellido);
          cy.get('td').eq(3).should('have.text', usuario);
        });
    });
  });

  it('elimina el ultimo registro', () => {
    cy.get('tbody tr').last().as('lastRow');

    // Guarda ID y usuario para validar luego
    cy.get('@lastRow').within(() => {
      cy.get('td').eq(0).invoke('text').then((txt) => {
        cy.wrap(txt.trim()).as('rowId');
      });
      cy.get('td').eq(3).invoke('text').then((txt) => {
        cy.wrap(txt.trim()).as('rowUser');
      });
    });

    cy.on('window:confirm', () => true);

    cy.get('@lastRow').within(() => {
      cy.contains('button', /Eliminar/i).click();
    });

    // Ya no debe existir esa fila ni el usuario en la tabla
    cy.get('@rowId').then((id) => {
      const rowRegex = new RegExp(`^\\s*${id}\\s*`);
      cy.contains('tbody tr', rowRegex).should('not.exist');
    });
    cy.get('@rowUser').then((user) => {
      cy.contains('tbody tr', user).should('not.exist');
    });
  });
});
