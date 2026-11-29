import { expect, test } from "vitest";
import { page } from "vitest/browser";

import { mount } from "../../../support/render-astro";

test("falls back to panel A for an unknown tab", async () => {
  await mount("features/tabs/components/TabPanel", { tab: "zzz" });
  await expect
    .element(page.getByRole("heading", { name: "Panel A" }))
    .toBeVisible();
});
