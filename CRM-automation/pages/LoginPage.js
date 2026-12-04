class LoginPage {
  constructor(page, baseUrl) {
    this.page = page;
    this.baseUrl = baseUrl;
    this.usernameInput = page.locator('#user_name');
    this.passwordInput = page.locator('#username_password');
    this.loginButton = page.locator('#bigbutton');
    this.errorMessage = page.getByText(
      /You must specify a valid username and password/i,
    );
  }

  async open() {
    await this.page.goto(this.baseUrl);
    await this.usernameInput.waitFor({ state: 'visible' });
  }

  async signIn(username, password) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }
}

module.exports = LoginPage;
