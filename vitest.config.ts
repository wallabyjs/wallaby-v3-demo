import { playwright } from "@vitest/browser-playwright";
import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    projects: [
      {
        test: {
          name: "browser",
          include: ["test/browser/**/*.test.?(c|m)[jt]s"],
          setupFiles: [
          ],
          browser: {
            headless: true,
            enabled: true,
            screenshotFailures: false,
            provider: playwright(),
            instances: [{ browser: "chromium" }],
          },
        },
      },
      {
        test: {
          name: "node",
          environment: "node",
          include: ["test/node/**/*.test.?(c|m)[jt]s"],
        },
      },
    ],
  },
});
