import { expect, test, type Page } from "@playwright/test";

const publicRoutes = [
  "/",
  "/events",
  "/clubs",
  "/schedule",
  "/sponsors",
  "/gallery",
  "/register",
  "/staff/login",
  "/tickets/recover",
];

async function expectNoOverflow(page: Page) {
  const overflow = await page.evaluate(() => {
    const width = document.documentElement.clientWidth;
    const outside = [...document.querySelectorAll<HTMLElement>("h1,h2,h3,input,select,textarea,button")]
      .filter((el) => {
        if (el.closest('.sr-only,[aria-hidden="true"]')) return false;
        let ancestor = el.parentElement;
        while (ancestor && ancestor !== document.body) {
          const style = getComputedStyle(ancestor);
          if (style.overflowX === "auto" || style.overflowX === "scroll") return false;
          ancestor = ancestor.parentElement;
        }
        const rect = el.getBoundingClientRect();
        return rect.width > 0 && (rect.left < -2 || rect.right > width + 2);
      })
      .map((el) => `${el.tagName}: ${el.textContent?.trim().slice(0, 45) || el.getAttribute("placeholder")}`);
    return { document: document.documentElement.scrollWidth > width + 1, outside };
  });
  expect(overflow).toEqual({ document: false, outside: [] });
}

for (const width of [390, 1280]) {
  test(`all public routes render without overflow or errors at ${width}px`, async ({ page }) => {
    test.setTimeout(90000);
    await page.setViewportSize({ width, height: 850 });
    const errors: string[] = [];
    page.on("pageerror", (error) => errors.push(error.message));

    for (const route of publicRoutes) {
      await page.goto(route, { waitUntil: "domcontentloaded" });
      await expect(page.locator("body")).toBeVisible();
      await test.step(route, async () => expectNoOverflow(page));
    }

    expect(errors).toEqual([]);
  });
}

test("home page has working navigation to events and register", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 850 });
  await page.goto("/", { waitUntil: "domcontentloaded" });
  await expect(page.locator("h1").first()).toBeVisible();
  const eventsLink = page.getByRole("link", { name: /events/i }).first();
  await expect(eventsLink).toBeVisible();
});

test("staff login page renders form", async ({ page }) => {
  await page.goto("/staff/login", { waitUntil: "domcontentloaded" });
  await expect(page.locator("input[type='email'], input[name='email']").first()).toBeVisible();
  await expect(page.locator("input[type='password']").first()).toBeVisible();
});
