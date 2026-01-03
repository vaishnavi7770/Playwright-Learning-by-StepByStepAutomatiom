//Topic Name-> #### Assertion ####

//import test and export library from playwright
import { test, expect } from "@playwright/test";
import { text } from "stream/consumers";

//craete test and give name i.e. Demo Login Test 1
//create async() function its a anomomus function so use => and curly bracket start and stop
//give page fixture in async function

test('Assertion Test 1', async ({ page }) => {

    await page.goto('https://kitchen.applitools.com/')
    await page.pause()

    //Assertion 
    //check the element present or not using assertion
    await expect(page.locator('text=The Kitchen')).toHaveCount(1);

    if (await page.locator('text=The Kitchen')) {
        await page.locator('text=The Kitchen').click()
    }

    //check element visiable or hidden
    //soft use- case fail tri zali tri excution stop nahi krt te naext line excute krte 
    await expect(page.locator('text=The Kitchen')).toBeVisible()
    await expect.soft(page.locator('text=The Kitchen')).toBeHidden()


    //check the element Enabled/Disabled
    await expect(page.locator('text=The Kitchen')).toBeEnabled()
    await expect.soft(page.locator('text=The Kitchen')).toBeDisabled()

    //check the element toHaveText/ NottoHaveText
    await expect(page.locator('text=The Kitchen')).toHaveText('The Kitchen')
    await expect.soft(page.locator('text=The Kitchen')).not.toHaveText('The Kitchennn')

    //check the element using attribute value 
        await expect(page.locator('text=The Kitchen')).toHaveAttribute('class', /.*css-dpmy2a/)
        await expect(page.locator('text=The Kitchen')).toHaveClass( /.*css-dpmy2a/)

        //check page URL and Title
                await expect(page).toHaveURL('https://kitchen.applitools.com/')
                await expect(page).toHaveTitle(/.*Kitchen/)
//visual validation with screenshot
await expect(page).toHaveScreenshot()
});