import { Locator, Page } from '@playwright/test';

export class Hoge {
  private readonly page: Page;
  private readonly baseUrl = 'http://localhost:3002/';

  readonly topNavigation: Locator;
  readonly logoLink: Locator;
  readonly featuresNavLink: Locator;
  readonly workflowNavLink: Locator;
  readonly faqNavLink: Locator;
  readonly contactLink: Locator;
  readonly trialLink: Locator;
  readonly heroHeading: Locator;
  readonly heroDescription: Locator;
  readonly startTrialCta: Locator;
  readonly demoCta: Locator;
  readonly featuresSectionHeading: Locator;
  readonly workflowSectionHeading: Locator;
  readonly faqSectionHeading: Locator;
  readonly consultationCta: Locator;
  readonly demoVideoCta: Locator;

  constructor(page: Page) {
    this.page = page;

    this.topNavigation = page.getByRole('navigation', { name: '主要ナビゲーション' });
    this.logoLink = page.getByRole('link', { name: 'Codex', exact: true }).first();
    this.featuresNavLink = page.getByRole('link', { name: '機能' });
    this.workflowNavLink = page.getByRole('link', { name: 'ワークフロー' });
    this.faqNavLink = page.getByRole('link', { name: 'FAQ' });
    this.contactLink = page.getByRole('link', { name: 'お問い合わせ' });
    this.trialLink = page.getByRole('link', { name: '無料で試す' });
    this.heroHeading = page.getByRole('heading', { level: 1, name: 'CodexでAIと共創する未来へ' });
    this.heroDescription = page.getByText(
      'Codexは、チームの知見とAIをシームレスに統合するコラボレーションプラットフォームです。設計からレビューまで、動きのあるワークスペースでプロジェクトを推進しましょう。',
    );
    this.startTrialCta = page.getByRole('link', { name: '無料トライアルを開始' });
    this.demoCta = page.getByRole('link', { name: 'インタラクティブデモを見る' });
    this.featuresSectionHeading = page.getByRole('heading', { level: 2, name: 'プロダクトの特長' });
    this.workflowSectionHeading = page.getByRole('heading', {
      level: 2,
      name: 'ライブワークフローでチームが止まらない',
    });
    this.faqSectionHeading = page.getByRole('heading', { level: 2, name: 'よくあるご質問' });
    this.consultationCta = page.getByRole('link', { name: '専任チームに相談する' });
    this.demoVideoCta = page.getByRole('link', { name: 'デモ動画を視聴する' });
  }

  async goto(): Promise<void> {
    await this.page.goto(this.baseUrl);
  }

  async openFeaturesSection(): Promise<void> {
    await this.featuresNavLink.click();
  }

  async openWorkflowSection(): Promise<void> {
    await this.workflowNavLink.click();
  }

  async openFaqSection(): Promise<void> {
    await this.faqNavLink.click();
  }

  async startTrial(): Promise<void> {
    await this.startTrialCta.click();
  }

  async openInteractiveDemo(): Promise<void> {
    await this.demoCta.click();
  }

  async contactTeam(): Promise<void> {
    await this.consultationCta.click();
  }
}
