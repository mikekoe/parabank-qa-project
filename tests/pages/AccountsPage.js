
class AccountsPage {
  constructor(page) {
    this.page = page;

    this.openAccountLink = page.getByRole('link', {
      name: 'Open New Account',
    });

    this.accountsOverviewLink = page.getByRole('link', {
      name: 'Accounts Overview',
    });

    this.transferFundsLink = page.getByRole('link', {
      name: 'Transfer Funds',
    });

    this.accountRows = page.locator('#accountTable tbody tr');
    this.accountType = page.locator('#type');
    this.sourceAccount = page.locator('#fromAccountId');
    this.destinationAccount = page.locator('#toAccountId');
    this.amountInput = page.locator('#amount');

    this.openAccountButton = page.locator(
      'input[type="button"][value="Open New Account"]'
    );

    this.transferButton = page.locator(
      'input[type="submit"][value="Transfer"]'
    );
  }

  async openOverview() {
    await this.accountsOverviewLink.click();
    await this.accountRows.first().waitFor({ state: 'visible' });
  }

  async getAccounts() {
    await this.openOverview();

    return this.accountRows.evaluateAll(rows =>
      rows
        .filter(row => row.querySelector('a'))
        .map(row => {
          const cells = row.querySelectorAll('td');

          return {
            id: cells[0].innerText.trim(),
            balance: Number(
              cells[1].innerText.replace(/[$,]/g, '')
            ),
          };
        })
    );
  }

  async openSavingsAccount() {
    const accounts = await this.getAccounts();

    const fundedAccount = accounts.find(
      account => account.balance >= 100
    );

    if (!fundedAccount) {
      throw new Error(
        'No account has the minimum $100 required deposit.'
      );
    }

    await this.openAccountLink.click();

    await this.accountType.waitFor({ state: 'visible' });
    await this.accountType.selectOption('1');

    await this.sourceAccount.waitFor({ state: 'visible' });
    await this.sourceAccount.selectOption(fundedAccount.id);

    await this.openAccountButton.click();

    const newAccount = this.page.locator('#newAccountId');

    await newAccount.waitFor({ state: 'visible' });

    return newAccount.innerText();
  }

  async transferFunds(amount) {
    const accounts = await this.getAccounts();

    const availableAccounts = accounts.filter(
      account => account.balance > amount
    );

    if (availableAccounts.length < 2) {
      throw new Error(
        'Not enough funded accounts for a transfer.'
      );
    }

    const source = availableAccounts[0];

    const destination = accounts.find(
      account => account.id !== source.id
    );

    const sourceBefore = source.balance;
    const destinationBefore = destination.balance;

    await this.transferFundsLink.click();

    await this.sourceAccount.waitFor({ state: 'visible' });
    await this.destinationAccount.waitFor({ state: 'visible' });

    await this.sourceAccount.selectOption(source.id);
    await this.destinationAccount.selectOption(destination.id);

    await this.amountInput.fill(String(amount));
    await this.transferButton.click();

    await this.page.locator('#showResult').waitFor({
      state: 'visible',
    });

    const updatedAccounts = await this.getAccounts();

    const sourceAfter = updatedAccounts.find(
      account => account.id === source.id
    );

    const destinationAfter = updatedAccounts.find(
      account => account.id === destination.id
    );

    if (!sourceAfter || !destinationAfter) {
      throw new Error(
        'Could not retrieve updated account balances.'
      );
    }

    return {
      sourceId: source.id,
      destinationId: destination.id,
      sourceBefore,
      sourceAfter: sourceAfter.balance,
      destinationBefore,
      destinationAfter: destinationAfter.balance,
      amount,
    };
  }
}

module.exports = { AccountsPage };
