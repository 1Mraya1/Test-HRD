import { test, expect } from "@playwright/test";

test("เพิ่มสมรรถนะหลัก", async ({ page }) => {
  await page.goto("/home");

  await page.getByRole("button", { name: /จัดการ/ }).click();

  await page.locator('a[href="/competency/management"]').click();
  await expect(page).toHaveURL("/competency/management");

  await page.getByRole("button", { name: "เพิ่ม" }).click();
  await expect(page.locator("body")).toContainText("สร้างสมรรถนะใหม่");

  await page.getByLabel("ชื่อสมรรถนะ").fill("mainComTest 1");
  await page.getByLabel("คำอธิบายเพิ่มเติม").fill("-");

  await page.getByRole("button", { name: "ยืนยัน" }).click();

  await page.locator('th.sortable:has-text("รหัส")').click();
  await page.getByRole("button", { name: "Last page" }).click();

  await page.waitForLoadState("networkidle");

  //   await expect(page.locator("body")).toContainText("mainComTest 1");
});

test("เพิ่มสมรรถนะสายวิชาการ", async ({ page }) => {
  await page.goto("/home");

  await page.getByRole("button", { name: /จัดการ/ }).click();

  await page.locator('a[href="/competency/management"]').click();
  await expect(page).toHaveURL("/competency/management");

  await page.getByRole("tab", { name: "สมรรถนะสายวิชาการ" }).click();

  await page.getByRole("button", { name: "เพิ่ม" }).click();
  await expect(page.locator("body")).toContainText("สร้างสมรรถนะใหม่");

  await page.getByLabel("ชื่อสมรรถนะ").fill("acaComTest 1");
  await page.getByLabel("คำอธิบายเพิ่มเติม").fill("-");

  await page.getByRole("button", { name: "ยืนยัน" }).click();

  await page.locator('th.sortable:has-text("รหัส")').click();
  await page.getByRole("button", { name: "Last page" }).click();

  await page.waitForLoadState("networkidle");

  //   await expect(page.locator("body")).toContainText("acaComTest 1");
});

test("สมรรถนะสายสนับสนุนวิชาการ", async ({ page }) => {
  await page.goto("/home");

  await page.getByRole("button", { name: /จัดการ/ }).click();

  await page.locator('a[href="/competency/management"]').click();
  await expect(page).toHaveURL("/competency/management");

  await page.getByRole("tab", { name: "สมรรถนะสายสนับสนุนวิชาการ" }).click();

  await page.getByRole("button", { name: "เพิ่ม" }).click();
  await expect(page.locator("body")).toContainText("สร้างสมรรถนะใหม่");

  await page.getByLabel("ชื่อสมรรถนะ").fill("acasupComTest 1");
  await page.getByLabel("คำอธิบายเพิ่มเติม").fill("-");

  await page.getByRole("button", { name: "ยืนยัน" }).click();

  await page.locator('th.sortable:has-text("รหัส")').click();
  await page.getByRole("button", { name: "Last page" }).click();

  await page.waitForLoadState("networkidle");

  //   await expect(page.locator("body")).toContainText("acasupComTest 1");
});

test("สมรรถนะทางการบริหาร", async ({ page }) => {
  await page.goto("/home");

  await page.getByRole("button", { name: /จัดการ/ }).click();

  await page.locator('a[href="/competency/management"]').click();
  await expect(page).toHaveURL("/competency/management");

  await page.getByRole("tab", { name: "สมรรถนะทางการบริหาร" }).click();

  await page.getByRole("button", { name: "เพิ่ม" }).click();
  await expect(page.locator("body")).toContainText("สร้างสมรรถนะใหม่");

  await page.getByLabel("ชื่อสมรรถนะ").fill("adminisComTest 1");
  await page.getByLabel("คำอธิบายเพิ่มเติม").fill("-");

  await page.getByRole("button", { name: "ยืนยัน" }).click();

  await page.locator('th.sortable:has-text("รหัส")').click();
  await page.getByRole("button", { name: "Last page" }).click();

  await page.waitForLoadState("networkidle");

  //   await expect(page.locator("body")).toContainText("adminisComTest 1");
});
