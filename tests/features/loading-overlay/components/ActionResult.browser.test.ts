import { expect, test } from "vitest";
import { page } from "vitest/browser";

import { $, mount } from "../../../support/render-astro";

const component = "features/loading-overlay/components/ActionResult";

test("renders the complete state visible, with its reset link", async () => {
  await mount(component, {
    status: "complete",
    resetHref: "/base/components/loading-overlay",
  });
  await expect
    .element(page.getByRole("heading", { name: "Action Complete" }))
    .toBeVisible();
  expect($("#state-complete").hidden).toBe(false);
  expect($<HTMLAnchorElement>("a").getAttribute("href")).toBe(
    "/base/components/loading-overlay",
  );
});

test("renders the error state with a retry link", async () => {
  await mount(component, { status: "error", resetHref: "/x" });
  await expect
    .element(page.getByRole("heading", { name: "Action Failed" }))
    .toBeVisible();
  await expect.element(page.getByRole("link", { name: "Retry" })).toBeVisible();
});
