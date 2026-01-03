import { test, expect } from "@playwright/test";
import { describe } from "node:test";

/* ===================== TEST 1 ===================== */

describe('My All TestCases', ()=>{
    
test.beforeEach(async ({page }) => {

    await page.goto('https://proclaimzuat.zylem.in/login');
    await page.getByRole('textbox', { name: 'User Name' }).click();
    await page.getByRole('textbox', { name: 'User Name' }).fill('vaishnavim@sapl.net');
    await page.getByRole('textbox', { name: 'Password' }).click();
    await page.getByRole('textbox', { name: 'Password' }).fill('Proclaim@123');
    await page.getByRole('button', { name: 'Login' }).click();
   
});

/* ===================== TEST 2 ===================== */
test('Click on Dist', async ({ page }) => {

    await expect(page.getByRole('region', { name: 'scrollable content' }).first()).toBeVisible();

    await page.getByRole('button', { name: 'Masters' }).click();
    await expect(page.getByRole('link', { name: 'Distributor' })).toBeVisible();
    await page.getByRole('button', { name: 'Distributor' }).click();
    await page.waitForTimeout(6000); // 3 seconds

    
});


/* ===================== TEST 3 ===================== */
test('Logout', async ({ page }) => {
await page.waitForTimeout(5000); // 3 seconds
    await page.getByRole('button', { name: 'Logout' }).click();
})


test.afterEach(async ({ page }) => {

   await page.close()
})
});