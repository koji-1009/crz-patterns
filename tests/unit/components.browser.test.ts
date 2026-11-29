import { beforeEach, describe, expect, test } from "vitest";
import { commands, page } from "vitest/browser";

declare module "vitest/browser" {
  interface BrowserCommands {
    renderAstro: (
      path: string,
      props?: Record<string, unknown>,
      slots?: Record<string, string>,
    ) => Promise<string>;
  }
}

// The component renders in Node (see vitest.config.ts); its HTML is mounted
// here so the checks run against the browser's own DOM and behaviour.
async function mount(
  name: string,
  props: Record<string, unknown> = {},
  slots: Record<string, string> = {},
) {
  document.body.innerHTML = await commands.renderAstro(
    `/src/components/${name}.astro`,
    props,
    slots,
  );
}

function $<T extends Element = HTMLElement>(selector: string) {
  const el = document.querySelector<T>(selector);
  if (!el) throw new Error(`${selector} not rendered`);
  return el;
}

beforeEach(() => {
  document.body.innerHTML = "";
});

describe("PrimaryButton", () => {
  test("defaults to type=button, so a command button inside a form still runs", async () => {
    await mount("PrimaryButton", {}, { default: "Go" });
    expect($<HTMLButtonElement>("button").type).toBe("button");
  });

  test("keeps an explicit type", async () => {
    await mount("PrimaryButton", { type: "submit" }, { default: "Send" });
    expect($<HTMLButtonElement>("button").type).toBe("submit");
  });
});

describe("ActionResult", () => {
  test("renders the complete state visible, with its reset link", async () => {
    await mount("ActionResult", {
      status: "complete",
      resetHref: "/base/components/loading-overlay",
    });
    await expect.element(page.getByRole("heading", { name: "Action Complete" })).toBeVisible();
    expect($("#state-complete").hidden).toBe(false);
    expect($<HTMLAnchorElement>("a").getAttribute("href")).toBe(
      "/base/components/loading-overlay",
    );
  });

  test("renders the error state with a retry link", async () => {
    await mount("ActionResult", { status: "error", resetHref: "/x" });
    await expect.element(page.getByRole("heading", { name: "Action Failed" })).toBeVisible();
    await expect.element(page.getByRole("link", { name: "Retry" })).toBeVisible();
  });
});

describe("ActionRunner", () => {
  test("carries both result URLs for its script", async () => {
    await mount("ActionRunner", {
      id: "ov",
      completeHref: "/r/complete",
      errorHref: "/r/error",
    });
    const root = $("[data-action-runner]");
    expect(root.dataset.overlay).toBe("ov");
    expect(root.dataset.completeHref).toBe("/r/complete");
    expect(root.dataset.errorHref).toBe("/r/error");
  });

  test("labels every setting the script reads", async () => {
    await mount("ActionRunner", { id: "ov", completeHref: "/c", errorHref: "/e" });
    for (const [label, cfg] of [
      ["Delay", "delay"],
      ["Result", "result"],
      ["After completion", "after"],
    ] as const) {
      const select = page.getByLabelText(new RegExp(`^${label}`)).element();
      expect((select as HTMLElement).dataset.cfg).toBe(cfg);
    }
  });

  test("the execute button opens its overlay with no script", async () => {
    await mount("ActionRunner", { id: "ov", completeHref: "/c", errorHref: "/e" });
    await page.getByRole("button", { name: "Execute Action" }).click();
    expect($<HTMLDialogElement>("dialog#ov").open).toBe(true);
  });
});

describe("StepConfirmation", () => {
  test("renders every label at build time with a slot for its value", async () => {
    await mount("StepConfirmation", {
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
    expect(page.getByRole("link", { name: /Back/ }).element().getAttribute("href")).toBe(
      "/step2",
    );
    expect(page.getByRole("status").element().textContent).toBe("");
  });
});

describe("StepGuard", () => {
  test("carries its key and restart URL on a hidden element", async () => {
    await mount("StepGuard", { storageKey: "multi-step", restartHref: "/step1" });
    const guard = $("[data-step-guard]");
    expect(guard.hidden).toBe(true);
    expect(guard.dataset.storageKey).toBe("multi-step");
    expect(guard.dataset.restartHref).toBe("/step1");
  });
});

describe("DraftForm", () => {
  test("derives every id from its prop", async () => {
    await mount("DraftForm", { id: "d2", action: "/forms/draft", storageKey: "k" });
    expect($("form").id).toBe("d2-form");
    const ids = [...document.querySelectorAll("input, textarea")].map((el) => el.id);
    expect(ids).toEqual(["d2-name", "d2-email", "d2-message"]);
  });

  test("submits by GET with no named inputs, so no input reaches the URL", async () => {
    await mount("DraftForm", { id: "d", action: "/forms/draft", storageKey: "k" });
    const form = $<HTMLFormElement>("form");
    expect(form.method).toBe("get");
    expect([...new FormData(form).keys()]).toEqual([]);
  });
});

describe("ValidationForm", () => {
  test("points the form at its own success message", async () => {
    await mount("ValidationForm", { id: "v" });
    const successId = $<HTMLFormElement>("form").dataset.success;
    expect(successId).toBe("v-success");
    expect(document.getElementById(successId ?? "")?.hidden).toBe(true);
  });

  test("the browser enforces the postal code pattern", async () => {
    await mount("ValidationForm", { id: "v" });
    const postal = $<HTMLInputElement>('input[name="postal"]');
    postal.value = "1234567";
    expect(postal.checkValidity()).toBe(false);
    postal.value = "123-4567";
    expect(postal.checkValidity()).toBe(true);
  });
});

describe("TabPanel", () => {
  test("falls back to panel A for an unknown tab", async () => {
    await mount("TabPanel", { tab: "zzz" });
    await expect.element(page.getByRole("heading", { name: "Panel A" })).toBeVisible();
  });
});
