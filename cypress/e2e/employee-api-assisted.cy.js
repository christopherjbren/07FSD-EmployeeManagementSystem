describe("Employee management UI with API setup", () => {
  let employee;

  beforeEach(() => {
    cy.request("POST", "http://localhost:5000/api/employees", {
      firstName: "Taylor",
      lastName: "Brooks",
      email: `taylor.${Date.now()}@example.com`,
      department: "Operations",
      jobTitle: "Operations Coordinator",
      employmentStatus: "Active",
      hireDate: "2026-06-01",
      salary: 59000
    }).then((response) => {
      employee = response.body.data;
    });
  });

  afterEach(() => {
    if (employee?.id) {
      cy.request({
        method: "DELETE",
        url: `http://localhost:5000/api/employees/${employee.id}`,
        failOnStatusCode: false
      });
    }
  });

  it("shows the employee created through the API", () => {
    cy.visit("/");

    cy.contains(employee.email).should("be.visible");
  });
});