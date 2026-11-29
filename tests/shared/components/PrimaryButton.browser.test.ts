import { expect, test } from "vitest";

import { $, mount } from "../../support/render-astro";

const component = "shared/components/PrimaryButton";

test("defaults to type=button, so a command button inside a form still runs", async () => {
  await mount(component, {}, { default: "Go" });
  expect($<HTMLButtonElement>("button").type).toBe("button");
});

test("keeps an explicit type", async () => {
  await mount(component, { type: "submit" }, { default: "Send" });
  expect($<HTMLButtonElement>("button").type).toBe("submit");
});
