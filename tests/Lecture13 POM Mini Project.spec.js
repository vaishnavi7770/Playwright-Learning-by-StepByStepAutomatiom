import { test, expect } from "@playwright/test"
import { LoginPage } from '../Pages/Login'

test('test', async ({ page }) => {

  //class
  const Login = new LoginPage(page)
  await Login.gotoPageURL()
  await Login.loginCredential('tomsmith', 'SuperSecretPassword!')
});