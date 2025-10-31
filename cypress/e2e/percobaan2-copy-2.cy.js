describe("Test Automation Practice", () => {
  it("Isi form dengan error ditangani", () => {
    // Gunakan fixture JSON
    cy.fixture("userData").then((data) => {
      cy.visit("https://testautomationpractice.blogspot.com/");

      // Isi form dari data JSON
      cy.get("#name").type(data.name);
      cy.get("#email").type(data.email);
      cy.get("#phone").type(data.phone);
      cy.get(`#${data.gender}`).check(); // ceklist radio male/female
      cy.get("#country").select(data.country);

      // Coba isi hari yang ada di JSON (bisa salah untuk test error)
      cy.get("#tuesday").check();
      cy.get(`#${data.days}`).check();

      // Isi tanggal
      cy.get("#start-date").type(data.startDate);
      cy.get("#end-date").type(data.endDate);

      // Klik tombol submit (opsional)
      cy.get('button.submit-btn').click();
      cy.get("#singleFileInput").attachFile('contoh.pdf');
      cy.get("#singleFileForm button").click();
      cy.window().then((win) => {
      cy.stub(win, "prompt").returns("Harry");
    });

    // 🔹 Klik tombol Prompt Alert
    cy.get("#promptBtn").click();

      // Tambahkan assertion untuk memicu error kalau data tidak sesuai
      cy.url().should("include", "testautomationpractice"); // Contoh validasi
    });
  });
});
