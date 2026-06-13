import {Page,Locator} from '@playwright/test'

export class LoginPage{

readonly page: Page;
 // ── Locators ────────────────────────────────────────────────────────────────
readonly UsernameField:Locator;
readonly PasswordField:Locator;
readonly LoginButton:Locator;
readonly ForgotPassword:Locator;
//*****************************Define Locator */
constructor (page: Page)
{
this.page= page;
this.UsernameField=page.getByRole('textbox',{name:'Username'});
this.PasswordField=page.getByRole('textbox',{name:'Password'});
this.LoginButton=page.getByRole('button',{name:'Login'});
this.ForgotPassword=page.getByText('Forgot your password?');
}
//***************** Open Url
async goto()
{
  await this.page.goto('/web/index.php/auth/login');
  await this.page.waitForLoadState('networkidle');
}
//******************fill username */
async FillUsername(username:string)
{
      await this.UsernameField.clear();
      await this.UsernameField.fill(username);

}
/******************fill password */
async FillPassword(password:string)
{
 await this.PasswordField.clear();
 await this.PasswordField.fill(password);
}
//**************************click login button */
async ClickLoignButton()
{
  await this.LoginButton.click();
  await this.page.waitForLoadState('networkidle');
}
//***********************fill login form */
async FillLoginForm(data:{username:string;password:string;})
  {
   await this.FillUsername(data.username);
   await this.FillPassword(data.password);
   await this.ClickLoignButton();

  }
  //********************* Empty field*/
  async EmptyLoginForm(data:{username:string;password:string;})
  {
   await this.FillUsername(data.username);
   await this.FillPassword(data.password);
  }
//*************************forgetpassword */
async ForgetPasswordlink()
{
  await this.ForgotPassword.click();
}
}