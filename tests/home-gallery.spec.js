import { test, expect } from "@playwright/test";
import fs from "node:fs";

for (const width of [1440, 390]) {
  test(`Morning gallery layout, graph navigation and source data at ${width}`, async ({
    page,
  }) => {
    const errors = [],
      external = [];
    page.on("pageerror", (error) => errors.push(error.message));
    page.on("request", (request) => {
      if (
        /^https?:/.test(request.url()) &&
        new URL(request.url()).hostname !== "127.0.0.1"
      )
        external.push(request.url());
    });
    await page.setViewportSize({ width, height: 1000 });
    await page.goto("");
    await expect(page.locator("html")).toHaveAttribute(
      "data-react-ready",
      "true",
    );
    await expect(page.locator(".product-glass-card")).toHaveCount(2);
    await expect(page.locator(".gallery-tool-card")).toHaveCount(6);
    await expect(page.locator(".interactive-edition-card")).toHaveCount(3);
    await expect(page.locator('.interactive-edition-card[href="starlight-box.html"]')).toBeVisible();
    await expect(page.locator('.interactive-edition-card[href="fireworks.html"]')).toBeVisible();
    await expect(page.locator('.interactive-edition-card[href="christmas.html"]')).toBeVisible();
    await expect(page.locator(".hero-status-pill")).toBeVisible();
    await expect(page.locator(".gallery-letter-card")).toBeVisible();
    await expect(page.locator(".product-copy").first()).toHaveAttribute(
      "href",
      /project.html\?id=recallai/,
    );
    const expectedDays = await page.evaluate(() =>
      window.SITE_SNAPSHOT.github.weeks
        .slice(0, 26)
        .reduce((count, week) => count + week.days.length, 0),
    );
    const expectedTotal = await page.evaluate(() =>
      String(window.SITE_SNAPSHOT.github.total),
    );
    await expect(page.locator(".gallery-heatmap rect")).toHaveCount(
      expectedDays,
    );
    await expect(page.locator(".gallery-metrics")).toContainText(expectedTotal);
    if (width === 1440) {
      const graphLink = page.locator('.idea-card a[aria-label="视频灵感"]');
      await graphLink.hover();
      await expect(page.locator(".idea-card line.is-connected")).toHaveCount(3);
      await expect(graphLink).toHaveAttribute("href", "video-prompts.html");
    } else {
      const links = page.locator(".idea-links a");
      await expect(links).toHaveCount(7);
      await expect(links.filter({ hasText: "视频灵感" })).toHaveAttribute(
        "href",
        "video-prompts.html",
      );
      const heights = await links.evaluateAll((items) =>
        items.map((link) => link.getBoundingClientRect().height),
      );
      expect(Math.min(...heights)).toBeGreaterThanOrEqual(44);
    }
    await page.locator(".product-1 .product-preview").click();
    await expect(page.locator("dialog.image-viewer")).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(page.locator("dialog.image-viewer")).toBeHidden();
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    ).toBeTruthy();
    fs.mkdirSync(".tmp/home-gallery", { recursive: true });
    await page.locator('#home-title').scrollIntoViewIfNeeded();
    await page.evaluate(() => { document.activeElement?.blur(); window.scrollTo(0, 0); });
    await page.screenshot({
      path: `.tmp/home-gallery/${width}.png`,
      fullPage: true,
    });
    expect(errors).toEqual([]);
    expect(external).toEqual([]);
  });
}

test("Homepage hero fits a 320 × 568 viewport", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 568 });
  await page.goto("");
  await expect(page.locator("html")).toHaveAttribute("data-react-ready", "true");
  const bounds = await page.evaluate(async () => {
    await document.fonts.ready;
    return {
      heroRight: document.querySelector(".prism-scene").getBoundingClientRect().right,
      actionsBottom: document.querySelector(".hero-actions").getBoundingClientRect().bottom,
      pageWidth: document.documentElement.scrollWidth,
    };
  });
  expect(bounds.heroRight).toBeLessThanOrEqual(300);
  expect(bounds.actionsBottom).toBeLessThanOrEqual(568);
  expect(bounds.pageWidth).toBe(320);
});
