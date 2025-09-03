import { test, expect } from "@playwright/test";

test("เพิ่มสมรรถนะหลัก", async ({ page }) => {
  await page.goto("/home");

  await page.getByRole("button", { name: /จัดการ/ }).click();

  await page.getByRole("link", { name: "สมรรถนะ" }).click();
  await expect(page).toHaveURL("/competency/management");

  await page.getByRole("button", { name: "เพิ่ม" }).click();
  await expect(page.locator("body")).toContainText("สร้างสมรรถนะใหม่");
});
