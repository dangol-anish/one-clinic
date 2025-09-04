describe("Multi-Step Form", () => {
  beforeEach(() => {
    cy.visit("/"); // replace with the route of your multi-step form
  });

  it("should complete the form successfully", () => {
    // Step 1: Select role
    cy.contains("I am a Clinic Owner").click();
    cy.contains("Next").click();

    // Step 2: Fill profile
    cy.get('input[placeholder="Clinic Name"]').type("Test Clinic");
    cy.get('input[placeholder="Clinic Contact Number"]').type("1234567890");
    cy.get('input[placeholder="Address"]').type("123 Main Street");
    cy.contains("Next").click();

    // Step 3: Select clinic type
    cy.contains("Dental").click();
    cy.contains("Next").click();

    // Step 4: Domain setup
    cy.contains("I want to use sub-domain").click();
    cy.get('input[placeholder="Preferred Domain"]').type("testclinic");
    cy.contains("Next").click();

    // Step 5: Personalize clinic
    cy.contains("1-25").click(); // appointment expectation
    cy.get('input[placeholder="Primary Color"]').type("#ff0000");
    cy.get('input[placeholder="Secondary Color"]').type("#00ff00");
    cy.contains("Next").click();

    // Step 6: Choose plan
    cy.contains("Standard Plan").click();
    cy.contains("Select & Continue").click();

    // Step 7: Congratulations
    cy.contains("All Set Up").should("exist");
  });
});
