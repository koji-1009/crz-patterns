import { commands } from "vitest/browser";

declare module "vitest/browser" {
  interface BrowserCommands {
    renderAstro: (
      path: string,
      props?: Record<string, unknown>,
      slots?: Record<string, string>,
    ) => Promise<string>;
  }
}

// The component renders in Node (the renderAstro command in vitest.config.ts);
// its HTML is mounted here so checks run against the browser's own DOM and
// behaviour. `component` is the path under src/ without the extension.
export async function mount(
  component: string,
  props: Record<string, unknown> = {},
  slots: Record<string, string> = {},
) {
  document.body.innerHTML = await commands.renderAstro(
    `/src/${component}.astro`,
    props,
    slots,
  );
}

export function $<T extends Element = HTMLElement>(selector: string) {
  const el = document.querySelector<T>(selector);
  if (!el) throw new Error(`${selector} not rendered`);
  return el;
}
