//import test and export library from playwright
import { test, expect } from '@playwright/test'

//craete test and give name i.e. Demo Login Test 1
//create async() function its a anomomus function so use => and curly bracket start and stop
//give page fixture in async function

test('Demo Login Test 1', async ({ page }) => {

    await page.goto('https://demo.applitools.com/')
    await page.pause()

    await page.locator('//input[@id="username"]').fill('Amit');
    await page.locator('//input[@id="password"]').fill('shaha');
    await page.locator('text=Sign in').click();
    await page.locator('text=ACME').isVisible();

    //Wait 
    // await page.waitForSelector('text=Sign in', { timeout: 4000 })
    //await expect(page.locator('text=Sign in')).toHaveCount(1)
})

//sarv  test paiki ekch test run krych asel tr test.only use krycha
test.only('Demo Login Test 2', async ({ page }) => {
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
    await page.getByRole('textbox', { name: 'Username' }).click();
    await page.getByRole('textbox', { name: 'Username' }).fill('Admin');
    await page.getByRole('textbox', { name: 'Password' }).click();
    await page.getByRole('textbox', { name: 'Password' }).fill('admin123');
    await page.getByRole('button', { name: 'Login' }).click();

    await page.getByRole('banner').getByRole('img', { name: 'profile picture' }).click();
    await expect(page.getByRole('menuitem', { name: 'About' })).toBeVisible();

    await page.getByRole('menuitem', { name: 'Logout' }).click();
});


test('Demo Login Test 3', async ({ page }) => {
    await page.goto('https://admin-demo.nopcommerce.com/login?returnUrl=%2Fadmin%2F');
    await page.locator('input[name="Email"]').click();
    await page.locator('input[name="Email"]').press('Control+a');
    await page.locator('input[name="Email"]').fill('admin@yourstore.com');
    await page.locator('input[name="Password"]').click();
    await page.locator('input[name="Password"]').press('Control+a');
    await page.locator('input[name="Password"]').fill('admin');
    await page.locator('text=Log in').click();
    await page.locator('#nopSideBarPusher i').click();
    await page.locator('text=Logout').click();
    await page.close();
});