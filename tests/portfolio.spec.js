import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test("production HTML works before JavaScript loads", async ({
  browser,
  baseURL,
}) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto(baseURL);
  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    "A little craft.",
  );
  await expect(page.locator("#about img")).toBeVisible();
  await expect(
    page.getByRole("link", { name: "sijankoirala.official@gmail.com" }),
  ).toHaveAttribute("href", "mailto:sijankoirala.official@gmail.com");
  await context.close();
});

test("page loads without runtime errors, failed assets, or horizontal overflow", async ({
  page,
}) => {
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(message.text());
  });
  page.on("response", (response) => {
    if (response.status() >= 400)
      errors.push(`${response.status()} ${response.url()}`);
  });
  await page.goto("/");
  await page.locator("#about").scrollIntoViewIfNeeded();
  await expect(page.locator(".clock")).toHaveText(/\d{2}:\d{2} NPT/);
  await expect
    .poll(() =>
      page
        .locator("#about img")
        .evaluate((img) => img.complete && img.naturalWidth > 0),
    )
    .toBe(true);
  for (const width of [320, 390, 768, 1024, 1440, 1920]) {
    await page.setViewportSize({ width, height: 900 });
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
      `No overflow at ${width}px`,
    ).toBe(true);
  }
  expect(errors).toEqual([]);
});

test("project views support focus, Escape, backdrop dismissal, and every project", async ({
  page,
}) => {
  await page.goto("/");
  for (const title of ["Apex UI", "Chronos Audio", "Verve Storefront"]) {
    const trigger = page.getByRole("button", {
      name: `Explore ${title}`,
      exact: true,
    });
    await trigger.click();
    const dialog = page.getByRole("dialog");
    await expect(dialog).toBeVisible();
    await expect(
      dialog.getByRole("heading", { name: title, exact: true }),
    ).toBeVisible();
    await expect(dialog.getByText(/not a live client product/)).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(dialog).toHaveCount(0);
    await expect(trigger).toBeFocused();
  }
  await page
    .getByRole("button", { name: "Explore Apex UI", exact: true })
    .click();
  await page.mouse.click(2, 2);
  await expect(page.getByRole("dialog")).toHaveCount(0);
});

test("services can expand and collapse with keyboard input", async ({
  page,
}) => {
  await page.goto("/");
  const service = page.locator(".service").nth(1);
  const summary = service.locator("summary");
  await summary.focus();
  await page.keyboard.press("Enter");
  await expect(service).toHaveAttribute("open", "");
  await expect(
    service.getByText("React interfaces & components"),
  ).toBeVisible();
  await page.keyboard.press("Enter");
  await expect(service).not.toHaveAttribute("open");
});

test("email copy provides success feedback and a useful failure fallback", async ({
  page,
  context,
  browserName,
}) => {
  test.skip(browserName !== "chromium");
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/");
  await page.getByRole("button", { name: "Copy email", exact: true }).click();
  await expect(
    page.getByRole("button", { name: "Email copied ✓" }),
  ).toBeVisible();
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(
    "sijankoirala.official@gmail.com",
  );
  await page.evaluate(() => {
    navigator.clipboard.writeText = () => Promise.reject(new Error("Denied"));
  });
  await page.getByRole("button", { name: "Email copied ✓" }).click();
  await expect(
    page.getByRole("button", { name: "Use the email link ↗" }),
  ).toBeVisible();
});

test("sculpture changes on request and reduced motion is respected", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const paths = page.locator(".sculpture-svg g");
  const before = await paths.innerHTML();
  await page.getByRole("button", { name: "Change sculpture shape" }).click();
  await expect(page.locator(".sculpture-caption")).toContainText("FIG. 02");
  expect(await paths.innerHTML()).not.toBe(before);
  expect(
    await page.evaluate(
      () => getComputedStyle(document.documentElement).scrollBehavior,
    ),
  ).toBe("auto");
});

test("mobile navigation opens, follows links, and closes with Escape", async ({
  page,
  isMobile,
}) => {
  test.skip(!isMobile);
  await page.goto("/");
  const toggle = page.locator(".menu-toggle");
  await toggle.click();
  await expect(toggle).toHaveAttribute("aria-expanded", "true");
  await page
    .getByRole("navigation")
    .getByRole("link", { name: "About", exact: true })
    .click();
  await expect(toggle).toHaveAttribute("aria-expanded", "false");
  await expect(page).toHaveURL(/#about$/);
  await page.locator(".site-header").scrollIntoViewIfNeeded();
  await toggle.click();
  await page.keyboard.press("Escape");
  await expect(toggle).toHaveAttribute("aria-expanded", "false");
});

test("page and project dialog pass automated accessibility checks", async ({
  page,
}) => {
  await page.goto("/");
  await page.evaluate(() => document.fonts.ready);
  const scan = () =>
    new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
      .analyze();
  expect((await scan()).violations).toEqual([]);
  await page
    .getByRole("button", { name: "Explore Apex UI", exact: true })
    .click();
  expect((await scan()).violations).toEqual([]);
});

test("work category filters, interactive modal previews, and FAQs work cleanly", async ({
  page,
}) => {
  await page.goto("/");
  await page
    .getByRole("group", { name: "Filter explorations by category" })
    .getByRole("button", { name: /Web Experience/ })
    .click();
  await expect(page.locator("#work article.project")).toHaveCount(1);
  await expect(
    page.getByRole("button", { name: "Explore Chronos Audio", exact: true }),
  ).toBeVisible();

  await page
    .getByRole("button", { name: "Explore Chronos Audio", exact: true })
    .click();
  const dialog = page.getByRole("dialog");
  const playBtn = dialog.getByRole("button", {
    name: "Play preview motion",
    exact: true,
  });
  await playBtn.click();
  await expect(
    dialog.getByRole("button", { name: "Pause preview motion", exact: true }),
  ).toHaveAttribute("aria-pressed", "true");
  await page.keyboard.press("Escape");
  await expect(dialog).toHaveCount(0);

  await page
    .getByRole("group", { name: "Filter explorations by category" })
    .getByRole("button", { name: /All/ })
    .click();
  await expect(page.locator("#work article.project")).toHaveCount(3);

  const faq = page.locator(".faq-item").nth(1);
  await faq.locator("summary").focus();
  await page.keyboard.press("Enter");
  await expect(faq).toHaveAttribute("open", "");
});

test("dark and light mode toggle updates theme, persists, and passes accessibility checks", async ({
  page,
}) => {
  await page.goto("/");
  await page.evaluate(() => document.fonts.ready);
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");

  await page.getByRole("button", { name: "Switch to dark mode" }).click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await expect(
    page.getByRole("button", { name: "Switch to light mode" }),
  ).toHaveAttribute("aria-pressed", "true");
  await page.evaluate(() =>
    Promise.all(
      document
        .getAnimations()
        .filter((a) => a instanceof CSSTransition)
        .map((a) => a.finished),
    ),
  );

  const scan = () =>
    new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
      .analyze();
  expect((await scan()).violations).toEqual([]);

  await page
    .getByRole("button", { name: "Explore Apex UI", exact: true })
    .click();
  expect((await scan()).violations).toEqual([]);
  await page.keyboard.press("Escape");

  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");

  await page.getByRole("button", { name: "Switch to light mode" }).click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
});

test("Nepali and English language toggle translates content, persists, and fits cleanly", async ({
  page,
  isMobile,
}) => {
  await page.goto("/");
  await page.evaluate(() => document.fonts.ready);
  await expect(page.locator("html")).toHaveAttribute("lang", "en");

  await page.getByRole("button", { name: "नेपाली", exact: true }).click();
  await expect(page.locator("html")).toHaveAttribute("lang", "ne");
  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    "अलिकति कला।",
  );
  await expect(page.locator("#about h2")).toContainText("जिज्ञासु मन।");
  if (!isMobile) {
    await expect(
      page.getByRole("navigation").getByRole("link", { name: "परिचय" }),
    ).toBeVisible();
  }

  for (const width of [320, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
      `No overflow in Nepali at ${width}px`,
    ).toBe(true);
  }

  // Test dark mode + Nepali together for WCAG accessibility
  await page.getByRole("button", { name: "डार्क मोडमा बदल्नुहोस्" }).click();
  await page.evaluate(() =>
    Promise.all(
      document
        .getAnimations()
        .filter((a) => a instanceof CSSTransition)
        .map((a) => a.finished),
    ),
  );
  const a11y = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
    .analyze();
  expect(a11y.violations).toEqual([]);

  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("lang", "ne");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");

  await page.getByRole("button", { name: "English", exact: true }).click();
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    "A little craft.",
  );
});

test("layout, header, and dialogs adapt cleanly across phone, landscape, tablet, and desktop viewports", async ({
  page,
}) => {
  await page.goto("/");
  await page.evaluate(() => document.fonts.ready);

  const viewports = [
    { width: 320, height: 568 },
    { width: 390, height: 844 },
    { width: 667, height: 375 },
    { width: 768, height: 1024 },
    { width: 1024, height: 768 },
    { width: 1280, height: 800 },
    { width: 1920, height: 1080 },
  ];

  for (const vp of viewports) {
    await page.setViewportSize(vp);
    const metrics = await page.evaluate(() => {
      const hdr = document.querySelector(".header-inner");
      const wrappedNav = [...document.querySelectorAll(".navigation a")].filter(
        (a) => getComputedStyle(a).display !== "none" && a.getClientRects().length > 1,
      );
      return {
        docOverflow: document.documentElement.scrollWidth > window.innerWidth,
        hdrOverflow: hdr.scrollWidth > hdr.clientWidth,
        wrappedCount: wrappedNav.length,
      };
    });
    expect(metrics.docOverflow, `No doc overflow at ${vp.width}x${vp.height}`).toBe(false);
    expect(metrics.hdrOverflow, `No header overflow at ${vp.width}x${vp.height}`).toBe(false);
    expect(metrics.wrappedCount, `No wrapped nav links at ${vp.width}x${vp.height}`).toBe(0);
  }

  for (const vp of [
    { width: 320, height: 568 },
    { width: 667, height: 375 },
  ]) {
    await page.setViewportSize(vp);
    for (const title of ["Apex UI", "Chronos Audio", "Verve Storefront"]) {
      await page
        .getByRole("button", { name: `Explore ${title}`, exact: true })
        .click();
      const dialog = page.getByRole("dialog");
      await expect(dialog).toBeVisible();
      const fits = await dialog.evaluate(
        (el) =>
          el.scrollWidth <= el.clientWidth + 1 &&
          el.getBoundingClientRect().width <= window.innerWidth,
      );
      expect(fits, `${title} dialog fits at ${vp.width}x${vp.height}`).toBe(true);
      await page.keyboard.press("Escape");
    }
  }
});
