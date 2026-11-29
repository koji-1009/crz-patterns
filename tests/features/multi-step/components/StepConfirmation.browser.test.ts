import { expect, test } from "vitest";
import { page } from "vitest/browser";

import { mount } from "../../../support/render-astro";

test("renders every label at build time with a slot for its value", async () => {
  await mount("features/multi-step/components/StepConfirmation", {
    storageKey: "k",
    fields: [
      { key: "name", label: "Name" },
      { key: "email", label: "Email" },
    ],
    backHref: "/step2",
  });
  const rows = [...document.querySelectorAll("[data-confirm-list] > div")];
  expect(rows.map((r) => r.querySelector("strong")?.textContent)).toEqual([
    "Name: ",
    "Email: ",
  ]);
  expect(
    rows.map((r) => r.querySelector<HTMLElement>("[data-field]")?.dataset.field),
  ).toEqual(["name", "email"]);
  expect(
    page.getByRole("link", { name: /Back/ }).element().getAttribute("href"),
  ).toBe("/step2");
  expect(page.getByRole("status").element().textContent).toBe("");
});
