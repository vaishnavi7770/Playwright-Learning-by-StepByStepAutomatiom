import { test, expect } from '@playwright/test';


test('test', async ({ page, context }) => {

    await page.goto('https://demo.automationtesting.in/Register.html');

    //#using any object property like -locator,click etc
    //use click
    await page.click('//input[@placeholder="Last Name"]')
    //use locator
    await page.locator('//input[@placeholder="Last Name"]').fill('Modi');
    //#using css selector 
    await page.locator('#basicBootstrapForm > div:nth-child(2) > div > textarea').fill('Karve Nagar Pune');
  
//screen pulse krun testing krych asel tr
    await page.pause();

    //# using xpath we can use two types og xpath
    //1st way to use xapth
    await page.locator('xpath=//input[@ng-model="EmailAdress"]').fill('modi@gmail.com');
    //2nd way to use xpath
    await page.locator('//*[@id="basicBootstrapForm"]/div[4]/div/input').fill('8923894934');

    //#using Text-we can use Text using two types
    //1st way 
       // await page.locator('text=msdd').fill('Bihari');
    //2nd way
      //await page.locator('input:has-text("firstpassword")').fill('Im@boss');

});