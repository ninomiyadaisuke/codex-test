import { expect, test } from '@playwright/test';
import { Hoge } from '../hoge/fuga';

test.describe('Codex landing page', () => {
  test('displays hero content with primary CTAs', async ({ page }) => {
    const hoge = new Hoge(page);
    await hoge.goto();

    await expect(hoge.heroHeading).toBeVisible();
    await expect(hoge.heroDescription).toContainText('Codexは、チームの知見とAIをシームレスに統合するコラボレーションプラットフォームです。');
    await expect(hoge.startTrialCta).toBeVisible();
    await expect(hoge.demoCta).toBeVisible();
  });

  test('navigates between sections from the top navigation', async ({ page }) => {
    const hoge = new Hoge(page);
    await hoge.goto();

    await hoge.openFeaturesSection();
    await expect(page).toHaveURL(/#features$/);

    await hoge.openWorkflowSection();
    await expect(page).toHaveURL(/#workflow$/);

    await hoge.openFaqSection();
    await expect(page).toHaveURL(/#faq$/);
  });

  test('presents footer contact options with correct destinations', async ({ page }) => {
    const hoge = new Hoge(page);
    await hoge.goto();

    await expect(hoge.consultationCta).toHaveAttribute('href', 'mailto:hello@codex.ai');
    await expect(hoge.demoVideoCta).toHaveAttribute('href', 'https://example.com/demo');
  });
});
