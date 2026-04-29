import { test, expect } from '@playwright/test';

test('Test Preencher com sucesso', async ({page}) => {
    await page.goto('https://practice-automation.com/')
    await page.getByText('Form Fields').click()
    await expect(page.getByText('Have fun!')).toBeVisible()
    await page.locator('[data-testid="name-input"]').fill('Vinicius Melo')
    await page.getByLabel('Password').fill('123456')
    await page.locator('#drink3').check()

    await expect(page.getByText('What is your favorite color?')).toBeVisible()
    await page.locator('#color2').click()
    await page.locator('[data-testid="automation"]').selectOption('Undecided')
    await expect(page.getByText('Playwright')).toBeVisible()
    await page.locator('[data-testid="email"]').fill('vinicius.melo@gmail.com')
    await page.locator('[data-testid="message"]').fill('Its been a great experience learning Playwright Automation')
    await page.locator('#submit-btn').click();

})