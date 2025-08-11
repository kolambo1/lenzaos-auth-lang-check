import { test, expect } from '@playwright/test';

const languages = [
  { label: 'English (United States)', keyword: 'English' },
  { label: 'English (United Kingdom)', keyword: 'English' },
  { label: 'Deutsch (Germany)', keyword: 'Deutsch' },
  { label: 'Español (Spain)', keyword: 'Español' },
  { label: 'Français (France)', keyword: 'Français' },
  { label: 'Italiano (Italy)', keyword: 'Italiano' },
  { label: 'Português (Brasil)', keyword: 'Português' },
  { label: 'Русский (Russia)', keyword: 'Русский' },
];

test.describe.parallel('🌐 Language switch on auth.lenzaos.com', () => {
  for (const lang of languages) {
    test(`should switch to ${lang.label}`, async ({ page }, testInfo) => {
      testInfo.setTimeout(90000); // увеличенный таймаут

      await test.step('🧭 Переход на страницу', async () => {
        await page.goto('https://auth.lenzaos.com', { timeout: 90000 });
        await page.locator('button.lang-switch').waitFor({ timeout: 15000 });
      });

      await test.step('📂 Открытие меню языков', async () => {
        const languageButton = page.locator('button.lang-switch');
        await expect(languageButton).toBeVisible();
        await languageButton.click();
      });

      await test.step(`🌍 Выбор языка: ${lang.label}`, async () => {
        const option = page.locator('.list-item__title', { hasText: lang.label });
        await expect(option).toBeVisible({ timeout: 10000 });
        await option.click();
      });

      await test.step(`🔍 Проверка переключения на ${lang.label}`, async () => {
        await expect(page.locator('body')).toContainText(lang.keyword);
      });

      await test.step('📸 Скриншот после переключения', async () => {
        await testInfo.attach(`screenshot-${lang.keyword}`, {
          body: await page.screenshot(),
          contentType: 'image/png',
        });
      });
    });
  }
});