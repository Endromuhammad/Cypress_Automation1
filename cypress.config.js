const { defineConfig } = require("cypress");
const fs = require("fs");
const path = require("path");

const errorFile = path.join("cypress", "reports", "errors.json");

module.exports = defineConfig({
  e2e: {
    setupNodeEvents(on, config) {
      // Pastikan folder reports sudah ada
      const dir = path.dirname(errorFile);
      if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });

      // Task untuk mencatat dan membersihkan error
      on("task", {
        logError(errorInfo) {
          let errors = [];

          // baca file kalau sudah ada
          if (fs.existsSync(errorFile)) {
            try {
              errors = JSON.parse(fs.readFileSync(errorFile, "utf-8")) || [];
            } catch {
              errors = [];
            }
          }

          // tambahkan error baru
          errors.push({
            title: errorInfo.title,
            message: errorInfo.error,
            time: new Date().toISOString(),
          });

          // tulis kembali ke file
          fs.writeFileSync(errorFile, JSON.stringify(errors, null, 2));
          console.log("⚠️ Error baru disimpan ke errors.json");

          return null; // harus return sesuatu supaya Cypress tidak hang
        },

        clearErrors() {
          fs.writeFileSync(errorFile, "[]", "utf-8");
          console.log("✅ File errors.json dikosongkan (tidak ada error).");
          return null;
        },

        fileExists(filePath) {
          const exists = fs.existsSync(filePath);
          console.log(`📂 Mengecek file: ${filePath} → ${exists ? "ADA" : "TIDAK ADA"}`);
          return exists;
        },
      });

      return config;
    },
  },
});
