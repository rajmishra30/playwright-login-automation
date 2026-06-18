const { test, expect } = require('@playwright/test');

const { LoginPage } = require('../pages/LoginPage');

const { loginData } = require('../test-data/loginData');


test.describe('Login Functionality Tests', () => {


    test('TC_01 - Verify login with valid credentials', async ({ page }) => {

        const loginPage = new LoginPage(page);

        await loginPage.navigate();

        await loginPage.login(
            loginData.validUsername,
            loginData.validPassword
        );

        await expect(page)
            .toHaveURL(/logged-in-successfully/);
    });


    test('TC_02 - Verify successful login URL', async ({ page }) => {

        const loginPage = new LoginPage(page);

        await loginPage.navigate();

        await loginPage.login(
            loginData.validUsername,
            loginData.validPassword
        );

        await expect(page)
            .toHaveURL(/logged-in-successfully/);
    });


    test('TC_03 - Verify success message after login', async ({ page }) => {

        const loginPage = new LoginPage(page);

        await loginPage.navigate();

        await loginPage.login(
            loginData.validUsername,
            loginData.validPassword
        );

        await expect(loginPage.successMessage)
            .toContainText('Logged In Successfully');
    });


    test('TC_04 - Verify Logout button visibility', async ({ page }) => {

        const loginPage = new LoginPage(page);

        await loginPage.navigate();

        await loginPage.login(
            loginData.validUsername,
            loginData.validPassword
        );

        await expect(loginPage.logoutButton)
            .toBeVisible();
    });


    test('TC_05 - Verify logout functionality', async ({ page }) => {

        const loginPage = new LoginPage(page);

        await loginPage.navigate();

        await loginPage.login(
            loginData.validUsername,
            loginData.validPassword
        );

        await loginPage.logout();

        await expect(page)
            .toHaveURL(
                'https://practicetestautomation.com/practice-test-login/'
            );
    });


    test('TC_06 - Verify login with invalid username', async ({ page }) => {

        const loginPage = new LoginPage(page);

        await loginPage.navigate();

        await loginPage.login(
            loginData.invalidUsername,
            loginData.validPassword
        );

        await expect(loginPage.errorMessage)
            .toContainText('Your username is invalid!');
    });


    test('TC_07 - Verify login with invalid password', async ({ page }) => {

        const loginPage = new LoginPage(page);

        await loginPage.navigate();

        await loginPage.login(
            loginData.validUsername,
            loginData.invalidPassword
        );

        await expect(loginPage.errorMessage)
            .toContainText('Your password is invalid!');
    });


    test('TC_08 - Verify login with empty username', async ({ page }) => {

        const loginPage = new LoginPage(page);

        await loginPage.navigate();

        await loginPage.login(
            '',
            loginData.validPassword
        );

        await expect(loginPage.errorMessage)
            .toBeVisible();
    });


    test('TC_09 - Verify login with empty password', async ({ page }) => {

        const loginPage = new LoginPage(page);

        await loginPage.navigate();

        await loginPage.login(
            loginData.validUsername,
            ''
        );

        await expect(loginPage.errorMessage)
            .toBeVisible();
    });


    test('TC_10 - Verify login with empty username and password', async ({ page }) => {

        const loginPage = new LoginPage(page);

        await loginPage.navigate();

        await loginPage.login('', '');

        await expect(loginPage.errorMessage)
            .toBeVisible();
    });

});