describe("EJS employee report", () => {
  it("renders employee records on the server", () => {
    cy.visit("http://localhost:5000/reports/employees");

    cy.contains("Employee Directory Report").should("be.visible");

    cy.get("[data-cy=ejs-employee-table]")
      .should("be.visible")
      .find("tbody tr")
      .should("have.length.greaterThan", 0);
  });

  it("sets the report visit cookie", () => {
    cy.visit("http://localhost:5000/reports/employees");

    cy.getCookie("lastReportVisit")
      .should("exist")
      .its("httpOnly")
      .should("equal", true);
  });
});