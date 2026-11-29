import { expect, test } from "vitest";

import { $, mount } from "../../../support/render-astro";

const component = "features/validation/components/ValidationForm";

test("points the form at its own success message", async () => {
  await mount(component, { id: "v" });
  const successId = $<HTMLFormElement>("form").dataset.success;
  expect(successId).toBe("v-success");
  expect(document.getElementById(successId ?? "")?.hidden).toBe(true);
});

test("the browser enforces the postal code pattern", async () => {
  await mount(component, { id: "v" });
  const postal = $<HTMLInputElement>('input[name="postal"]');
  postal.value = "1234567";
  expect(postal.checkValidity()).toBe(false);
  postal.value = "123-4567";
  expect(postal.checkValidity()).toBe(true);
});
