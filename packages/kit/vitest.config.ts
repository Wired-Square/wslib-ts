import solid from "vite-plugin-solid";
import { configDefaults, defineConfig } from "vitest/config";

const alone = "test/polyfills.alone.test.tsx";

export default defineConfig({
  plugins: [solid()],
  test: {
    environment: "jsdom",
    projects: [
      { extends: true, test: { name: "kit", setupFiles: ["@wired-square/kit/testing/setup"], exclude: [...configDefaults.exclude, alone] } },
      { extends: true, test: { name: "polyfills", setupFiles: ["@wired-square/kit/testing/polyfills"], include: [alone] } },
    ],
  },
});
