import { defineConfig } from "cypress";

export default defineConfig({
  component: {
    devServer: {
      framework: "next",
      bundler: "webpack",
    },
  },

  e2e: {
    baseUrl: "http://localhost:8000/dashboard/admin/home", // your running Next.js app
    supportFile: "app/cypress/support/e2e.ts", // <-- add this line
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
  },
});
