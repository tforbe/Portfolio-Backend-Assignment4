describe("Portfolio E2E Test", () => {
it("loads the home page, displays content", () => {
    cy.visit("/");
    cy.get("body").should("be.visible");
    cy.wait(1500);
    cy.get("a").should("have.length.greaterThan", 0);
    cy.wait(1500);
});
});
