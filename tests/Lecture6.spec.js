import { test, expect } from '@playwright/test';
import { snapshot } from 'node:test';

//start tracing using code
test('test', async ({ page, context }) => {

  await context.tracing.start
    ({
      snapshot: true,
      screenshot: true
    });

  await page.goto('https://practicetestautomation.com/practice-test-login/');
  await page.getByRole('textbox', { name: 'Username' }).click();
  await page.getByRole('textbox', { name: 'Username' }).fill('student');
  await page.getByRole('textbox', { name: 'Password' }).click();
  await page.getByRole('textbox', { name: 'Password' }).fill('Password123');
  await page.getByRole('button', { name: 'Submit123' }).click();
  await page.getByRole('link', { name: 'Practice', exact: true }).click();
  await page.getByRole('link', { name: 'Test Login Page' }).click();
  await page.close()

// stop tracing 
await context.tracing.stop({path: 'tracing zip file data.zip'})

});