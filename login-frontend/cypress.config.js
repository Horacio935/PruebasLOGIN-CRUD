// cypress.config.js (FRONTEND)
import { defineConfig } from "cypress";

export default defineConfig({
  e2e: {
    baseUrl: "http://localhost:5173",   // Vite
    supportFile: "cypress/support/e2e.js",
    video: false,
  },
  // (Opcional) cambia carpetas para distinguir artefactos de este proyecto
  videosFolder: "cypress/videos-ui",
  screenshotsFolder: "cypress/screenshots-ui",
});
