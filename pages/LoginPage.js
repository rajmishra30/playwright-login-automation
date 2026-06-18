class LoginPage {

    constructor(page) {

        this.page = page;

        this.usernameInput = page.locator('#username');

        this.passwordInput = page.locator('#password');

        this.submitButton = page.locator('#submit');

        this.successMessage = page.locator('.post-title');

        this.errorMessage = page.locator('#error');

        this.logoutButton = page.locator('.wp-block-button__link');
    }

    async navigate() {

        await this.page.goto(
            'https://practicetestautomation.com/practice-test-login/'
        );
    }

    async login(username, password) {

        await this.usernameInput.fill(username);

        await this.passwordInput.fill(password);

        await this.submitButton.click();
    }

    async logout() {

        await this.logoutButton.click();
    }
}

module.exports = { LoginPage };
