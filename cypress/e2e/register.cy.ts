describe("Registration Flow", () => {
  it("should successfully register a new user", () => {
    cy.visit("/register");

    // Step 1: Fill out basic information
    cy.get("input[name=phoneNumber]").type("9841234567");
    cy.get("input[name=email]").type("test@example.com");
    cy.get("input[name=clinicName]").type("Test Clinic");
    cy.get("button").contains("Register").click();

    // Step 2: Fill out OTP
    cy.get("input[aria-label='Please enter OTP character 1']").type("1");
    cy.get("input[aria-label='Please enter OTP character 2']").type("2");
    cy.get("input[aria-label='Please enter OTP character 3']").type("3");
    cy.get("input[aria-label='Please enter OTP character 4']").type("4");
    cy.get("input[aria-label='Please enter OTP character 5']").type("5");
    cy.get("input[aria-label='Please enter OTP character 6']").type("6");
    cy.get("button").contains("Verify").click();

    // Step 3: Fill out password
    cy.get("input[name=password]").type("password123");
    cy.get("input[name=confirmPassword]").type("password123");
    cy.get("button").contains("Continue").click();

    // Assert that the user is redirected to the dashboard
    cy.url().should("include", "/dashboard");
  });
});
