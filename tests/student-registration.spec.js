const { test, expect } = require('@playwright/test');
const { StudentRegistrationPage } = require('../pages/StudentRegistrationPage');

const validStudent = {
  firstName: 'Asha',
  lastName: 'Patel',
  email: 'asha@example.com',
  gender: 2,
  mobile: '9876543210',
  hobby: 2,
  address: '12 Sample Street',
};

test.describe('Student registration form', () => {
  let registrationPage;

  test.beforeEach(async ({ page }) => {
    registrationPage = new StudentRegistrationPage(page);
    await registrationPage.open();
  });

  test('submits valid student details and confirms the entered values', async () => {
    await registrationPage.fillForm(validStudent);
    await registrationPage.submit();

    await expect(registrationPage.confirmationTitle).toBeVisible();
    for (const [label, value] of [
      ['Student Name', 'Asha Patel'],
      ['Student Email', 'asha@example.com'],
      ['Gender', 'Female'],
      ['Mobile', '9876543210'],
      ['Hobbies', 'Reading'],
      ['Address', '12 Sample Street'],
    ]) {
      await expect(registrationPage.confirmationRow(label)).toContainText(value);
    }
  });

  test('rejects a 9-digit mobile number and does not submit the form', async ({ page }) => {
    await registrationPage.fillForm({ ...validStudent, mobile: '987654321' });
    await registrationPage.submit();

    await expect.poll(() => registrationPage.mobile.evaluate(input => input.matches(':invalid'))).toBe(true);
    await expect(registrationPage.confirmationTitle).not.toBeVisible();
    await expect(page.locator('.modal-content')).not.toBeVisible();
  });
});
