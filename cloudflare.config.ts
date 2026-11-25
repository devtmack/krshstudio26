import { defineConfig } from "cf/config";

export default defineConfig({
  accountId: "68da447f363a10562d8c6ff77ddb2b97",
  worker: {
    name: "krshstudio26",
    compatibilityDate: "2026-11-01",
    domains: ["krshstudio26.mackdesk.com"],
    assets: {
      htmlHandling: "auto-trailing-slash",
      notFoundHandling: "404-page",
    },
  },
});
