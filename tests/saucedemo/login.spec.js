const { test, expect } = require('@playwright/test');
test.beforeEach(async ({ page }) => {
    await page.goto('/');
});

test('standard_user loguje sie poprawnie', async ({ page }) => {
    await page.getByPlaceholder('Username').fill('standard_user');
    await page.getByPlaceholder('Password').fill('secret_sauce');
    await page.getByRole('button', { name: 'Login' }).click();
    await expect(page).toHaveURL(/inventory/);
    await expect(page.getByText('Products')).toBeVisible();
});
test('standard_user loguje się złym hasłem', async ({ page }) => {
    await page.getByPlaceholder('Username').fill('standard_user');
    await page.getByPlaceholder('Password').fill('ABC');
    await page.getByRole('button', { name: 'Login' }).click();
    await expect(page.getByText('Username and password do not match')).toBeVisible();
});
test('czy user jest zablokowany', async ({ page }) => {
    await page.getByPlaceholder('Username').fill('locked_out_user');
    await page.getByPlaceholder('Password').fill('secret_sauce');
    await page.getByRole('button', { name: 'Login' }).click();
    await expect(page.getByText('Sorry, this user has been locked out')).toBeVisible();
});
