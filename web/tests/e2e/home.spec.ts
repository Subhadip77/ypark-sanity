import { expect, test } from "@playwright/test";

test("home page shows the brand name", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("YPark");
});
