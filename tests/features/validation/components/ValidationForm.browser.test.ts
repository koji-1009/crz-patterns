import { expect, test } from "vitest";

import { $, mount } from "../../../support/render-astro";

const component = "features/validation/components/ValidationForm";

test("the success message is build-time HTML, hidden in a live region", async () => {
  await mount(component);
  const success = $<HTMLElement>("#validation-success");
  expect(success.hidden).toBe(true);
  expect(success.parentElement?.getAttribute("role")).toBe("status");
});

test("the browser enforces the postal code pattern", async () => {
  await mount(component);
  const postal = $<HTMLInputElement>('input[name="postal"]');
  postal.value = "1234567";
  expect(postal.checkValidity()).toBe(false);
  postal.value = "123-4567";
  expect(postal.checkValidity()).toBe(true);
});
