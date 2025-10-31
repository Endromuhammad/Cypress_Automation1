describe("GoRest API Testing", () => {
  const baseUrl = "https://gorest.co.in/public/v2";
  const token = Cypress.env("token");
  let userId; // disimpan untuk update & delete

  // CREATE (POST)
  it("Buat user baru", () => {
    cy.request({
      method: "POST",
      url: `${baseUrl}/users`,
      headers: {
        Authorization: token,
      },
      body: {
        name: "Harry Potter",
        gender: "male",
        email: `harry${Date.now()}@hogwarts.com`,
        status: "active",
      },
    }).then((response) => {
      expect(response.status).to.eq(201);
      expect(response.body).to.have.property("id");
      userId = response.body.id; // simpan ID user
      cy.log("✅ User berhasil dibuat, ID:", userId);
    });
  });

  // READ (GET)
  it("Ambil data user yang sudah dibuat", () => {
    cy.request({
      method: "GET",
      url: `${baseUrl}/users`,
      headers: {
        Authorization: token,
      },
    }).then((response) => {
      expect(response.status).to.eq(200);
      cy.log("Jumlah user yang terambil:", response.body.length);
    });
  });

  // UPDATE (PUT)
  it("Update data user", () => {
    cy.request({
      method: "PUT",
      url: `${baseUrl}/users/${userId}`,
      headers: {
        Authorization: token,
      },
      body: {
        name: "Harry Potter Updated",
        status: "inactive",
      },
    }).then((response) => {
      expect(response.status).to.eq(200);
      expect(response.body.name).to.eq("Harry Potter Updated");
      expect(response.body.status).to.eq("inactive");
      cy.log("✅ User berhasil diupdate");
    });
  });

  // DELETE
  it("Hapus user", () => {
    cy.request({
      method: "DELETE",
      url: `${baseUrl}/users/${userId}`,
      headers: {
        Authorization: token,
      },
    }).then((response) => {
      expect(response.status).to.eq(204);
      cy.log("✅ User berhasil dihapus");
    });
  });
});
