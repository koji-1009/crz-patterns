import { expect, test } from "vitest";

import { $, mount } from "../../../support/render-astro";

const component = "features/draft/components/DraftForm";

test("names the form and every field the draft is keyed by", async () => {
  await mount(component, { action: "/forms/draft", storageKey: "k" });
  expect($("form").id).toBe("draft-form");
  const ids = [...document.querySelectorAll("input, textarea")].map((el) => el.id);
  expect(ids).toEqual(["draft-name", "draft-email", "draft-message"]);
});

test("submits by GET with no named inputs, so no input reaches the URL", async () => {
  await mount(component, { action: "/forms/draft", storageKey: "k" });
  const form = $<HTMLFormElement>("form");
  expect(form.method).toBe("get");
  expect([...new FormData(form).keys()]).toEqual([]);
});
