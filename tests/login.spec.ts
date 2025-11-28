import { test, expect } from '@playwright/test';
import { beforeEach } from 'node:test';

test.beforeEach(async ({ page }) => {
  await page.goto('https://get.preprod.xometry.eu/');
  await page.getByTestId('uc-cnil-deny-all').click();
  await page.getByTestId('HeaderMenu__LogIn').click();
});

test('positive', async ({ page }) => {
  await page.getByTestId('SignInPage__EmailInput').fill('gidropony1905@gmail.com'); //email for positive case could be moved to other file like creds.ts from where it would be taken for running other tests.
  await page.getByTestId('SignInPage__SignInButton').click();
  await expect(page.getByText('Wrong email format')).not.toBeVisible(); //could be replaced 
  await expect(page.getByText('\'email\' is required')).not.toBeVisible(); // by snapshot assertion
});

test('empty', async ({ page }) => {
  await page.getByTestId('SignInPage__SignInButton').click();
  await expect(page.getByText('\'email\' is required')).toBeVisible();
});

test('invalid', async ({ page }) => {
  await page.getByTestId('SignInPage__EmailInput').fill('gidropony1905@gmail');
  await page.getByTestId('SignInPage__SignInButton').click();
  await expect(page.getByText('Wrong email format')).toBeVisible();
});

