import { expect, test } from "@playwright/test";

test("renders the initial routine workspace", async ({ page }) => {
  await page.goto("/");

  await expect(page.getByRole("heading", { name: "ScheduleMe" })).toBeVisible();
  await expect(page.getByLabel("Entrada guiada")).toBeVisible();
  await expect(page.getByLabel("Blocos planejados")).toBeVisible();
});
