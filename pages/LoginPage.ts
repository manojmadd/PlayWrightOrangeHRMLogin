import { expect, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class LoginPage extends BasePage {
  private usernameInput;
  private passwordInput;
  private loginButton;
  private errorMessage;

  constructor(page: Page) {
    super(page);

    this.usernameInput = page.locator(
      'input[name="username"]'
    );

    this.passwordInput = page.locator(
      'input[name="password"]'
    );

    this.loginButton = page.locator(
      'button[type="submit"]'
    );

    this.errorMessage = page.locator(
      '.oxd-alert-content-text'
    );
  }

  async login(username: string, password: string) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }

  async verifySuccessfulLogin() {
    await expect(this.page).toHaveURL(/dashboard/);
  }

  async verifyInvalidLoginError() {
    await expect(this.errorMessage).toContainText(
      'Invalid credentials'
    );
  }
}