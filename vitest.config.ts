/// <reference types="vitest/config" />
import { playwright } from "@vitest/browser-playwright";
import { getViteConfig } from "astro/config";
import type { BrowserCommand } from "vitest/node";

// Astro renders on the server, so a component cannot render inside the
// browser. This command renders it in Node through Vite's SSR loader and hands
// the HTML to the browser test, which checks it against a real DOM.
const renderAstro: BrowserCommand<
  [path: string, props?: Record<string, unknown>, slots?: Record<string, string>]
> = async ({ project }, path, props = {}, slots = {}) => {
  const { experimental_AstroContainer } =
    await project.vite.ssrLoadModule("astro/container");
  const component = await project.vite.ssrLoadModule(path);
  const container = await experimental_AstroContainer.create();
  return container.renderToString(component.default, { props, slots });
};

// getViteConfig loads astro.config.mjs, so .astro files compile as in the
// build. Unit tests mirror src/ (tests/features, tests/shared, tests/pages);
// Playwright owns tests/*.spec.ts.
export default getViteConfig({
  test: {
    projects: [
      {
        extends: true,
        test: {
          name: "node",
          include: ["tests/**/*.test.ts"],
          exclude: ["tests/**/*.browser.test.ts"],
        },
      },
      {
        extends: true,
        test: {
          name: "browser",
          include: ["tests/**/*.browser.test.ts"],
          browser: {
            enabled: true,
            provider: playwright(),
            headless: true,
            instances: [{ browser: "chromium" }],
            commands: { renderAstro },
          },
        },
      },
    ],
  },
});
