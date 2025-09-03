import { chromium, expect, FullConfig } from "@playwright/test";

async function globalSetup(config: FullConfig) {
  const browser = await chromium.launch({ headless: false });
  const page = await browser.newPage();

  await page.goto("https://hrd-dev.buu.ac.th/login");

  await page
    .getByRole("textbox", { name: "อีเมล/รหัสพนักงาน" })
    .fill("superadmin");
  await page.getByRole("textbox", { name: "รหัสผ่าน" }).fill("1234");
  await page.getByRole("button", { name: "เข้าสู่ระบบ" }).click();

  await page.getByText("เข้าสู่ระบบสำเร็จ").waitFor({ timeout: 10000 });
  // บันทึก state
  await page.context().storageState({ path: "storageState.json" });

  await browser.close();
}

export default globalSetup;
