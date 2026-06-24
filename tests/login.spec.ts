import { test } from '@playwright/test';
import * as path from 'path';
import { ExcelUtil } from '../utils/ExcelUtil';
import { LoginPage } from '../pages/LoginPage';

const excelPath = path.resolve(
  __dirname,
  '../test-data/testData.xlsx'
);

const testData = ExcelUtil.readExcel(excelPath);

test.describe('OrangeHRM Login DDT', () => {

  testData.forEach((data, index) => {

    test(
      `Login Validation ${index + 1} - ${data.Username} - ${data.ExpectedResult}`,
      async ({ page }) => {

        const loginPage = new LoginPage(page);

        await page.goto(
          'https://opensource-demo.orangehrmlive.com/web/index.php/auth/login'
        );

        await loginPage.login(
          data.Username,
          data.Password
        );

        if (data.ExpectedResult === 'Valid') {
          await loginPage.verifySuccessfulLogin();
        } else {
          await loginPage.verifyInvalidLoginError();
        }
      }
    );
  });
});