import { expect, test } from "vitest";

import { $, mount } from "../../../support/render-astro";

test("carries its key and restart URL on a hidden element", async () => {
  await mount("features/multi-step/components/StepGuard", {
    storageKey: "multi-step",
    restartHref: "/step1",
  });
  const guard = $("[data-step-guard]");
  expect(guard.hidden).toBe(true);
  expect(guard.dataset.storageKey).toBe("multi-step");
  expect(guard.dataset.restartHref).toBe("/step1");
});
