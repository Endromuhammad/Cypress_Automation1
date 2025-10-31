import "./commands";
import 'cypress-file-upload';

// Tangani error tak terduga tanpa menggangu test
Cypress.on("uncaught:exception", (err) => {
  console.error("⚠️ Uncaught Exception:", err.message);
  return false; // biar test lanjut terus
});

before(() => {
  // Kosongkan file error di awal run
  cy.task("clearErrors");
});

afterEach(function () {
  // Jika test gagal, catat error
  if (this.currentTest.state === "failed") {
    cy.task("logError", {
      title: this.currentTest.title,
      error: this.currentTest.err.message,
    });
  }
});

// Setelah semua test selesai, pastikan file errors.json tetap valid
after(() => {
  cy.task("fileExists", "cypress/reports/errors.json").then((exists) => {
    if (exists) {
      cy.readFile("cypress/reports/errors.json").then((data) => {
        if (!data || data.length === 0) {
          cy.task("clearErrors");
        }
      });
    } else {
      cy.task("clearErrors");
    }
  });
});
