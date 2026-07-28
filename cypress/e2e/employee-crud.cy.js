describe("Employee CRUD workflows", () => {
  const employeeEmail = `jamie.${Date.now()}@example.com`;

  beforeEach(() => {
    cy.visit("/");
  });

  it("validates required employee fields", () => {
    cy.get("[data-cy=save-employee-button]").click();

    cy.get("[data-cy=firstName-error]")
      .should("be.visible")
      .and("contain", "First name is required");
  });

  it("creates, searches, updates, and deletes an employee", () => {
    cy.get("[data-cy=first-name-input]").type("Jamie");
    cy.get("[data-cy=last-name-input]").type("Rivera");
    cy.get("[data-cy=email-input]").type(employeeEmail);

    cy.get("[data-cy=department-select]")
      .select("Engineering");

    cy.get("[data-cy=job-title-input]")
      .type("QA Engineer");

    cy.get("[data-cy=status-select]").select("Active");
    cy.get("[data-cy=hire-date-input]").type("2026-07-01");
    cy.get("[data-cy=salary-input]").type("68000");

    cy.get("[data-cy=save-employee-button]").click();

    cy.get("[data-cy=feedback-message]")
      .should("contain", "Employee added successfully");

    cy.get("[data-cy=employee-search]").type(employeeEmail);

    cy.contains("[data-cy=employee-row]", employeeEmail)
      .should("be.visible")
      .within(() => {
        cy.get("[data-cy=edit-employee-button]").click();
      });

    cy.get("[data-cy=job-title-input]")
      .clear()
      .type("Senior QA Engineer");

    cy.get("[data-cy=save-employee-button]").click();

    cy.get("[data-cy=feedback-message]")
      .should("contain", "Employee updated successfully");

    cy.on("window:confirm", () => true);

    cy.contains(
      "[data-cy=employee-row]",
      "Senior QA Engineer"
    ).within(() => {
      cy.get("[data-cy=delete-employee-button]").click();
    });

    cy.get("[data-cy=feedback-message]")
      .should("contain", "Employee deleted successfully");

    cy.contains("[data-cy=employee-row]", employeeEmail)
      .should("not.exist");
  });
});