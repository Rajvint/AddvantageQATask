class StudentRegistrationPage {
  constructor(page) {
    this.page = page;
    this.firstName = page.locator('#firstName');
    this.lastName = page.locator('#lastName');
    this.email = page.locator('#userEmail');
    this.mobile = page.locator('#userNumber');
    this.address = page.locator('#currentAddress');
    this.submitButton = page.locator('#submit');
    this.confirmationTitle = page.getByText('Thanks for submitting the form', { exact: true });
  }

  async open() {
    await this.page.goto('/automation-practice-form');
  }

  async fillForm({ firstName, lastName, email, gender, mobile, hobby, address }) {
    await this.firstName.fill(firstName);
    await this.lastName.fill(lastName);
    await this.email.fill(email);
    await this.page.locator(`label[for="gender-radio-${gender}"]`).click();
    await this.mobile.fill(mobile);
    await this.page.locator(`label[for="hobbies-checkbox-${hobby}"]`).click();
    await this.address.fill(address);
  }

  async submit() {
    await this.submitButton.scrollIntoViewIfNeeded();
    await this.submitButton.click();
  }

  confirmationRow(label) {
    return this.page.getByRole('row').filter({
      has: this.page.getByRole('cell', { name: label, exact: true }),
    });
  }
}

module.exports = { StudentRegistrationPage };
