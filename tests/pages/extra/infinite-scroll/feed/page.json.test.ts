import type { APIContext } from "astro";
import { describe, expect, test } from "vitest";

import {
  feedPage,
  TOTAL_PAGES,
} from "../../../../../src/features/feed/data/feed";
import {
  GET,
  getStaticPaths,
} from "../../../../../src/pages/extra/infinite-scroll/feed/[page].json";

describe("feed chunk endpoint", () => {
  test("generates chunks 2..N; chunk 1 is rendered into the page", () => {
    const paths = getStaticPaths();
    expect(paths.map((p) => p.params.page)).toEqual(
      Array.from({ length: TOTAL_PAGES - 1 }, (_, i) => String(i + 2)),
    );
  });

  test("serves the requested chunk as JSON", async () => {
    const res = await GET({ params: { page: "4" } } as unknown as APIContext);
    expect(res.headers.get("Content-Type")).toBe("application/json");
    expect(await res.json()).toEqual(feedPage(4));
  });
});
