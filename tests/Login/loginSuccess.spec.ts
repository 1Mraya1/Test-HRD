import { test, expect } from "@playwright/test";

test.use({ storageState: { cookies: [], origins: [] } }); // force logged-out state

test("Login Success", async ({ page }) => {
  await page.goto("https://hrd-dev.buu.ac.th/login");

  await page.getByTestId("login_username").fill("superadmin");
  await page.getByTestId("login_password").fill("1234");
  await page.getByRole("button", { name: "เข้าสู่ระบบ" }).click();

  await expect(page).toHaveURL("https://hrd-dev.buu.ac.th/home");
});
