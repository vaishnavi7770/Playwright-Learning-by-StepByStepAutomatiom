import { test, chromium } from "@playwright/test";

/* ===================== TEST 1 ===================== */

test('Slow Motion and Video-Record Test-1', async () => {

    const browser = await chromium.launch({
        slowMo: 500,
        headless: false
    });

    const context = await browser.newContext({
        recordVideo: {
            dir: 'videos/',
            size: { width: 800, height: 600 }
        }
    });

    const page = await context.newPage();

    await page.goto('https://practicetestautomation.com/practice-test-login/');
    await page.getByRole('textbox', { name: 'Username' }).fill('student');
    await page.getByRole('textbox', { name: 'Password' }).fill('Password123');
    await page.getByRole('button', { name: 'Submit' }).click();

    await context.close();
    await browser.close();
});

/* ===================== TEST 2 ===================== */

test('Slow Motion and Video-Record Test-2', async () => {

    const browser = await chromium.launch({
        headless: false,
        slowMo: 1000
    });

    const context = await browser.newContext({
        recordVideo: {
            dir: 'videos/',
            size: { width: 800, height: 600 }
        }
    });

    const page = await context.newPage();
    await page.goto('https://playwright.dev/docs/api/class-browsertype');

    //await context.close();
   // await browser.close();
})