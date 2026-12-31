
const { test, expect } = require('@playwright/test');

const { LoginPage } = require('./pages/LoginPage');
const { RegisterPage } = require('./pages/RegisterPage');
const { AccountsPage } = require('./pages/AccountsPage');

const demoUsername = 'john';
const demoPassword = 'demo';

test('PW-001: Register a new customer successfully', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const registerPage = new RegisterPage(page);

  const uniqueUsername = `qauser${Date.now()}`;

  await loginPage.goto();
  await loginPage.openRegistration();

  await registerPage.registerCustomer({
    firstName: 'QA',
    lastName: 'Tester',
    address: '123 Test Street',
    city: 'Lagos',
    state: 'Lagos',
    zipCode: '100001',
    phone: '08012345678',
    ssn: String(Date.now()).slice(-9),
    username: uniqueUsername,
    password: 'TestPass123!',
  });

  await expect(page.locator('#rightPanel'))
    .toContainText('Your account was created successfully');

  await expect(page.locator('#rightPanel'))
    .toContainText(`Welcome ${uniqueUsername}`);
});

test('PW-002: Login with an incorrect password displays an error', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.goto();

  await loginPage.login(demoUsername, 'WrongPassword123!');

  await expect(page.locator('#rightPanel .error'))
    .toBeVisible();
});

test('PW-003: Open a Savings account successfully', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const accountsPage = new AccountsPage(page);

  await loginPage.goto();
  await loginPage.login(demoUsername, demoPassword);

  const newAccountId = await accountsPage.openSavingsAccount();

  expect(newAccountId).not.toBe('');

  await accountsPage.openOverview();

  await expect(
    page.locator('#accountTable tbody a', {
      hasText: newAccountId,
    })
  ).toBeVisible();
});

test('PW-004: Transfer funds and verify updated balances', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const accountsPage = new AccountsPage(page);

  await loginPage.goto();
  await loginPage.login(demoUsername, demoPassword);

  const result = await accountsPage.transferFunds(10);

  expect(result.sourceAfter).toBeCloseTo(
    result.sourceBefore - result.amount,
    2
  );

  expect(result.destinationAfter).toBeCloseTo(
    result.destinationBefore + result.amount,
    2
  );
});
