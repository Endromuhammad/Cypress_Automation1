function checkTitleInclude(expectedText) {
  if (!expectedText || expectedText.trim() === '') {
    throw new Error('Parameter "expectedText" tidak boleh kosong! Harus diisi.');
  }

  cy.title().should('include', expectedText);
}


describe('Test Pertama', () => {
  it('Membuka situs Cypress', () => {
    cy.visit('https://www.saucedemo.com/v1/')
    checkTitleInclude('Labs');
  })
})
