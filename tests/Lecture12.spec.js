import { test, expect, firefox } from "@playwright/test";
import { describe } from "node:test";


//  ##### Annotation #######

describe('My All TestCases', () => {

    test.beforeEach(async ({ page }) => {

        await page.goto('https://proclaimzuat.zylem.in/login');
        await page.getByRole('textbox', { name: 'User Name' }).click();
        await page.getByRole('textbox', { name: 'User Name' }).fill('vaishnavim@sapl.net');
        await page.getByRole('textbox', { name: 'Password' }).click();
        await page.getByRole('textbox', { name: 'Password' }).fill('Proclaim@123');
        await page.getByRole('button', { name: 'Login' }).click();
    });

    //skip
    test.skip('Test to be skip - Click on Dist', async ({ page }) => {

        await page.getByRole('button', { name: 'Masters' }).click();
        await page.getByRole('button', { name: 'Distributor' }).click();
        await expect(page.getByRole('navigation', { name: 'pagination navigation' })).toBeVisible();
    });

    //fail
    test('Test to be Not Yet Ready - Click on Retailor', async ({ page }) => {
        await page.getByRole('button', { name: 'Masters' }).click();
        await page.getByRole('button', { name: 'Retailer' }).click();
        await expect(page.getByRole('navigation', { name: 'pagination navigation' })).toBeVisible();
        test.fail();
    });

    //fixme
    test.fixme('Test to be fixme - Click on Item', async ({ page }) => {
        await page.getByRole('button', { name: 'Masters' }).click();
        await page.getByRole('button', { name: 'Item' }).click();
        await expect(page.getByRole('row', { name: 'Item Item Alias ERPCode Brand' })).toBeVisible();
    });

    //slow

    test('Test to be slow - Click on Unit of measurement', async ({ page }) => {

        await page.getByRole('button', { name: 'Masters' }).click();
        await page.getByRole('button', { name: 'Unit of measurement' }).click();
        await expect(page.getByRole('row', { name: 'UOM Description Conversion To' })).toBeVisible();
        test.slow
    });

    //only
    test.only('Test to be  only - Click on Gift', async ({ page }) => {
        await page.getByRole('button', { name: 'Masters' }).click();
        await page.getByRole('button', { name: 'Gift' }).click();
        await expect(page.getByRole('row', { name: 'Gift Name Gift Alias Gift' })).toBeVisible();
    });

    //skip conditionlly
    test('Test to be skip conditionlly - Click on Import Data', async ({ page }) => {
     test.skip(browserName ==='firefox', 'ship working on firefox')
      await page.getByRole('button', { name: 'Masters' }).click();
        await page.getByRole('button', { name: 'Import Data' }).click();
        await expect(page.getByRole('navigation', { name: 'pagination navigation' })).toBeVisible();
    });

    test.afterEach(async ({ page }) => {

        await page.close()
    })
});


//  ##### Tag #######

//at the of run test use --grep "@smoke"  (npx playwright test ./Lecture12.spec.js --project=chromium --headed --grep "@smoke")
 test('Test to be - Click on Upload Decument @smoke', async ({ page }) => {
        await page.getByRole('button', { name: 'Masters' }).click();
        await page.getByRole('button', { name: 'Upload Document' }).click();
        await expect(page.getByRole('navigation', { name: 'pagination navigation' })).toBeVisible();
    });