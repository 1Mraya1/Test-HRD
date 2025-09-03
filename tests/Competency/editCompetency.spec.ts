import { test, expect } from "@playwright/test";

test("แก้ไขสมรรถนะหลัก", async ({ page }) => {
  await page.goto("/home");

  await page.locator('th.sortable:has-text("รหัส")').click();
  await page.getByRole("button", { name: "Last page" }).click();

  await page
    .locator("tr", { hasText: "mainComTest 1" })
    .locator('button:has(i:has-text("edit"))')
    .click();
});
