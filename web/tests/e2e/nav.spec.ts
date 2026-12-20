import { expect, test } from "@playwright/test";

test("solutions menu opens, moves focus with arrow keys and closes on Escape", async ({
  page,
}, testInfo) => {
  test.skip(testInfo.project.name !== "desktop", "Desktop-only menu");
  await page.goto("/");
  const trigger = page.getByRole("button", { name: "Solutions" });
  await trigger.focus();
  await page.keyboard.press("ArrowDown");
  const menu = page.getByRole("region", { name: "Solutions" });
  await expect(menu).toBeVisible();
  await expect(menu.getByRole("link").first()).toBeFocused();
  await page.keyboard.press("ArrowDown");
  await expect(menu.getByRole("link").nth(1)).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(menu).toBeHidden();
  await expect(trigger).toBeFocused();
});

test("mobile nav opens from the menu button and closes on Escape", async ({
  page,
}, testInfo) => {
  test.skip(testInfo.project.name !== "mobile", "Mobile-only sheet");
  await page.goto("/");
  const button = page.getByRole("button", { name: "Open menu" });
  await button.click();
  const dialog = page.getByRole("dialog", { name: "Menu" });
  await expect(dialog).toBeVisible();
  await expect(
    dialog.getByRole("link", { name: /YPartner/ }).first(),
  ).toBeVisible();
  for (let i = 0; i < 25; i += 1) await page.keyboard.press("Tab");
  await expect
    .poll(() =>
      page.evaluate(() =>
        Boolean(
          document
            .querySelector('[role="dialog"]')
            ?.contains(document.activeElement),
        ),
      ),
    )
    .toBe(true);
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await expect(button).toBeFocused();
});

test("design page hides skip link until focused", async ({
  page,
}, testInfo) => {
  test.skip(testInfo.project.name !== "desktop", "Keyboard check on desktop");
  await page.goto("/_design");
  await page.keyboard.press("Tab");
  await expect(
    page.getByRole("link", { name: "Skip to content" }),
  ).toBeFocused();
});
