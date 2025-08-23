describe("API /api/login", () => {
  it("400 si faltan campos", () => {
    cy.request({
      method: "POST",
      url: "/api/login",
      failOnStatusCode: false,
      body: {}
    }).then((res) => {
      expect(res.status).to.eq(400);
      expect(res.body.ok).to.eq(false);
    });
  });

  it("401 si credenciales inválidas", () => {
    cy.request({
      method: "POST",
      url: "/api/login",
      failOnStatusCode: false,
      body: { usuario: "noexiste", contrasena: "x" }
    }).then((res) => {
      expect(res.status).to.eq(401);
      expect(res.body.ok).to.eq(false);
    });
  });

  it("200 si credenciales válidas", () => {
    const usuario = Cypress.env("validUser") || "horace";
    const contrasena = Cypress.env("validPass") || "1234";

    cy.request("POST", "/api/login", { usuario, contrasena })
      .then((res) => {
        expect(res.status).to.eq(200);
        expect(res.body.ok).to.eq(true);
        expect(res.body.user).to.have.keys(["id", "nombre", "apellido", "usuario"]);
      });
  });
});
