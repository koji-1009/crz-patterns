import { describe, expect, test } from "vitest";

import {
  feedPage,
  PAGE_SIZE,
  TOTAL_PAGES,
} from "../../../../src/features/feed/data/feed";

describe("feedPage", () => {
  test("returns one full page of consecutive ids", () => {
    const items = feedPage(3);
    expect(items).toHaveLength(PAGE_SIZE);
    expect(items.map((i) => i.id)).toEqual(
      Array.from({ length: PAGE_SIZE }, (_, i) => 2 * PAGE_SIZE + i + 1),
    );
  });

  test("pages never overlap and together cover every id once", () => {
    const ids = Array.from({ length: TOTAL_PAGES }, (_, p) =>
      feedPage(p + 1).map((i) => i.id),
    ).flat();
    expect(new Set(ids).size).toBe(ids.length);
    expect(ids).toHaveLength(PAGE_SIZE * TOTAL_PAGES);
  });

  test("derives title and image seed from the same topic", () => {
    const [first] = feedPage(1);
    expect(first).toEqual({
      id: 1,
      title: "Mountains #1",
      body: "Statically generated at build time.",
      seed: "mountains-1",
    });
  });
});
