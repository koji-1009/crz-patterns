import { expect, test } from "vitest";

import { $, mount } from "../../../support/render-astro";

const component = "features/draft/components/DraftForm";

test("derives every id from its prop", async () => {
  await mount(component, { id: "d2", action: "/forms/draft", storageKey: "k" });
  expect($("form").id).toBe("d2-form");
  const ids = [...document.querySelectorAll("input, textarea")].map((el) => el.id);
  expect(ids).toEqual(["d2-name", "d2-email", "d2-message"]);
});

test("submits by GET with no named inputs, so no input reaches the URL", async () => {
  await mount(component, { id: "d", action: "/forms/draft", storageKey: "k" });
  const form = $<HTMLFormElement>("form");
  expect(form.method).toBe("get");
  expect([...new FormData(form).keys()]).toEqual([]);
});
