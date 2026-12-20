import { expect, test } from "vitest";
import { page } from "vitest/browser";

import { $, mount } from "../../../support/render-astro";

const component = "features/loading-overlay/components/ActionRunner";

test("carries both result URLs for its script", async () => {
  await mount(component, {
    id: "ov",
    completeHref: "/r/complete",
    errorHref: "/r/error",
  });
  const root = $(".action-runner");
  expect(root.dataset.overlay).toBe("ov");
  expect(root.dataset.completeHref).toBe("/r/complete");
  expect(root.dataset.errorHref).toBe("/r/error");
});

test("labels every setting the script reads", async () => {
  await mount(component, { id: "ov", completeHref: "/c", errorHref: "/e" });
  for (const [label, id] of [
    ["Delay", "action-delay"],
    ["Result", "action-result"],
    ["After completion", "action-after"],
  ] as const) {
    const select = page.getByLabelText(new RegExp(`^${label}`)).element();
    expect(select.id).toBe(id);
  }
});

test("the execute button opens its overlay with no script", async () => {
  await mount(component, { id: "ov", completeHref: "/c", errorHref: "/e" });
  await page.getByRole("button", { name: "Execute Action" }).click();
  expect($<HTMLDialogElement>("dialog#ov").open).toBe(true);
});
