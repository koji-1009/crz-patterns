import { test, expect } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.route("**://picsum.photos/**", (route) => route.abort());
});

test("scrolling the feed loads the next chunk", async ({ page }) => {
  await page.goto("extra/infinite-scroll/");
  const box = page.locator("#feed-box");
  await expect(box.getByText("Mountains #1", { exact: true })).toBeVisible();

  // Bring the first placeholder into view: it is what the observer watches.
  // Jumping straight to the bottom would skip past it without intersecting.
  await box.locator('li[data-state="skeleton"]').first().scrollIntoViewIfNeeded();
  await expect(box.getByText("Mountains #11", { exact: true })).toBeAttached();
});

test("a failed chunk offers a retry that loads it", async ({ page }) => {
  await page.route("**/feed/2.json", (route) => route.abort());
  await page.goto("extra/infinite-scroll/");
  const box = page.locator("#feed-box");
  await box.locator('li[data-state="skeleton"]').first().scrollIntoViewIfNeeded();

  const retry = box.getByRole("button", { name: "Load failed — Retry" });
  await expect(retry).toBeVisible();
  await page.unroute("**/feed/2.json");
  await retry.click();
  await expect(retry).toHaveCount(0);
  await expect(box.getByText("Mountains #11", { exact: true })).toBeAttached();
  await expect(box.getByText("— End of feed —")).toBeHidden();
});

test("a failed page leaves the link as plain navigation and says so", async ({
  page,
}) => {
  await page.route("**/seamless-paging/2/", (route) => route.abort());
  await page.goto("extra/seamless-paging/1/");
  const link = page.locator("#load-more");
  await expect(link).toHaveText("Load more (auto-load unavailable)", {
    useInnerText: true,
  });
  await expect(link).toHaveAttribute("href", /\/seamless-paging\/2\/$/);
});
