
class RegisterPage {
  constructor(page) {
    this.page = page;

    this.firstName = page.locator('#customer\\.firstName');
    this.lastName = page.locator('#customer\\.lastName');
    this.address = page.locator('#customer\\.address\\.street');
    this.city = page.locator('#customer\\.address\\.city');
    this.state = page.locator('#customer\\.address\\.state');
    this.zipCode = page.locator('#customer\\.address\\.zipCode');
    this.phone = page.locator('#customer\\.phoneNumber');
    this.ssn = page.locator('#customer\\.ssn');
    this.username = page.locator('#customer\\.username');
    this.password = page.locator('#customer\\.password');
    this.confirmPassword = page.locator('#repeatedPassword');

    this.registerButton = page.getByRole('button', {
      name: /register/i,
    });
  }

  async goto() {
    await this.page.goto('/register.htm');
  }

  async registerCustomer(customer) {
    await this.firstName.fill(customer.firstName);
    await this.lastName.fill(customer.lastName);
    await this.address.fill(customer.address);
    await this.city.fill(customer.city);
    await this.state.fill(customer.state);
    await this.zipCode.fill(customer.zipCode);
    await this.phone.fill(customer.phone);
    await this.ssn.fill(customer.ssn);
    await this.username.fill(customer.username);
    await this.password.fill(customer.password);
    await this.confirmPassword.fill(customer.password);
    await this.registerButton.click();
  }
}

module.exports = { RegisterPage };
