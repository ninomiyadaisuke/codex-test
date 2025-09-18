import Link from 'next/link';
import { Reveal } from '../components/reveal';

const stats = [
  { label: '導入企業', value: '320+' },
  { label: '共同作成したドキュメント', value: '48K' },
  { label: '自動化されたフロー', value: '5.2K' }
];

const features = [
  {
    title: 'インタラクティブなAIキャンバス',
    description:
      'ライブで指示を共有しながらAIと共同編集。マルチカーソルでチーム全体が同じ画面を操作できます。',
    detail: 'プロジェクトのヒントや生成したアウトラインはすべてリアルタイムで記録されます。'
  },
  {
    title: 'コンテキストを保つ知識ベース',
    description:
      'Codexのナレッジグラフが社内ドキュメントを整理し、AIへの指示に自動で関連情報を添付します。',
    detail: '権限管理付きで、必要なメンバーだけに情報を共有できます。'
  },
  {
    title: '承認フローとサンドボックス',
    description:
      '安全な承認プロセスと環境分離で、ガバナンス要件を満たしながらAI活用を促進します。',
    detail: '変更履歴とレビュータスクを自動生成し、監査対応もスムーズ。'
  }
];

const flows = [
  {
    title: 'アイデアを取り込む',
    description:
      'SlackやNotionからインスピレーションを収集し、Codexがベースラインのブリーフを提案します。'
  },
  {
    title: 'AIと共に磨き込む',
    description:
      '会話型エージェントがタスク分解・アサインを自動化。必要な質問を先読みして提示します。'
  },
  {
    title: '承認と公開',
    description:
      '承認担当者はハイライトされた差分だけを確認し、ワンクリックでプロダクトに反映できます。'
  }
];

const faqs = [
  {
    question: 'Codexは既存ツールと連携できますか？',
    answer:
      'はい。Slack、Notion、GitHub、Jiraなど主要コラボレーションツールとの連携コネクタを標準提供しています。'
  },
  {
    question: 'セキュリティ面はどのように担保されていますか？',
    answer:
      'SOC 2 Type IIを取得済みで、データはすべてAES-256で暗号化。アクセス制御と承認ログも細かく追跡できます。'
  },
  {
    question: '導入までのサポートはありますか？',
    answer:
      '専任のソリューションアーキテクトが要件定義から定着支援まで伴走します。PoCプログラムもご用意しています。'
  }
];

const container = 'mx-auto w-full max-w-[1120px] px-6';
const primaryButton =
  'relative inline-flex items-center justify-center rounded-full bg-gradient-to-r from-sky-400 via-indigo-400 to-violet-500 px-6 py-3 text-sm font-semibold text-slate-950 shadow-[0_24px_60px_-24px_rgba(19,27,61,0.65)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_32px_90px_-32px_rgba(22,33,82,0.85)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-200';
const glowButton =
  'before:absolute before:-inset-6 before:-z-10 before:animate-spin-slow before:bg-[conic-gradient(from_180deg,rgba(255,255,255,0.25),transparent_60%)] before:blur-3xl before:content-[""]';
const ghostButton =
  'inline-flex items-center justify-center rounded-full border border-white/20 bg-white/5 px-6 py-3 text-sm font-semibold text-slate-100 transition-all duration-300 hover:-translate-y-1 hover:border-white/40 hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/70';

export default function HomePage() {
  return (
    <main className="relative overflow-hidden">
      <div
        className="pointer-events-none absolute inset-0 -z-10 animate-pulse-gradient blur-3xl"
        style={{
          background:
            'radial-gradient(circle at 20% 20%, rgba(91,140,255,0.28), transparent 55%), radial-gradient(circle at 80% 18%, rgba(109,255,231,0.25), transparent 60%), radial-gradient(circle at 50% 65%, rgba(127,91,255,0.3), transparent 70%)'
        }}
        aria-hidden
      />

      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#04060f]/60 backdrop-blur-xl">
        <div className={`${container} flex h-20 items-center justify-between gap-6`}>
          <Link href="#top" className="flex items-center gap-3" aria-label="Codex">
            <span className="h-6 w-6 rounded-md bg-gradient-to-br from-sky-400 to-emerald-300 shadow-[0_0_18px_rgba(91,140,255,0.65)]" />
            <span className="text-sm font-semibold tracking-[0.28em] text-slate-200">Codex</span>
          </Link>
          <nav className="hidden items-center gap-8 text-sm text-slate-300 md:flex" aria-label="主要ナビゲーション">
            <Link href="#features" className="transition-colors duration-200 hover:text-slate-100">
              機能
            </Link>
            <Link href="#workflow" className="transition-colors duration-200 hover:text-slate-100">
              ワークフロー
            </Link>
            <Link href="#faq" className="transition-colors duration-200 hover:text-slate-100">
              FAQ
            </Link>
          </nav>
          <div className="hidden items-center gap-3 md:flex">
            <Link href="mailto:hello@codex.ai" className="text-sm text-slate-300 transition-colors duration-200 hover:text-slate-100">
              お問い合わせ
            </Link>
            <Link href="#cta" className={primaryButton}>
              無料で試す
            </Link>
          </div>
          <Link href="#cta" className={`${primaryButton} md:hidden`}>
            無料で試す
          </Link>
        </div>
      </header>

      <section className="relative pt-28 pb-24" id="top">
        <div className={`${container} grid items-center gap-16 lg:grid-cols-2`}>
          <Reveal className="flex flex-col gap-8">
            <p className="inline-flex items-center gap-2 self-start rounded-full border border-sky-400/30 bg-sky-400/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-sky-300">
              チームの生産性を加速するAIオーケストレーション
            </p>
            <div className="space-y-6">
              <h1 className="text-4xl font-semibold leading-tight tracking-tight text-slate-50 md:text-5xl">
                CodexでAIと共創する未来へ
              </h1>
              <p className="max-w-xl text-base text-slate-300 md:text-lg">
                Codexは、チームの知見とAIをシームレスに統合するコラボレーションプラットフォームです。設計からレビューまで、動きのあるワークスペースでプロジェクトを推進しましょう。
              </p>
            </div>
            <div className="flex flex-wrap gap-4">
              <Link href="#cta" className={`${primaryButton} ${glowButton}`}>
                無料トライアルを開始
              </Link>
              <Link
                href="https://example.com/demo"
                className={ghostButton}
                target="_blank"
                rel="noreferrer"
              >
                インタラクティブデモを見る
              </Link>
            </div>
          </Reveal>

          <Reveal className="lg:justify-self-end" delay={120}>
            <div className="grid gap-5 [transform:perspective(1100px)_rotateY(-8deg)_rotateX(6deg)]">
              <div className="rounded-3xl border border-white/15 bg-gradient-to-br from-slate-600/50 via-slate-900/70 to-slate-950/90 p-6 shadow-[0_24px_60px_-24px_rgba(19,27,61,0.65)] transition-transform duration-300 hover:-translate-y-1.5 hover:border-emerald-300/60">
                <span className="text-xs font-semibold uppercase tracking-[0.4em] text-sky-300">ライブキャンバス</span>
                <strong className="mt-3 block text-lg text-slate-50">共同編集セッション開始</strong>
                <p className="mt-3 text-sm text-slate-300">
                  会話に合わせてAIタスクが生成され、担当者のキューに自動で割り当て。
                </p>
              </div>
              <div className="rounded-3xl border border-white/12 bg-gradient-to-br from-slate-700/40 via-slate-900/60 to-slate-950/90 p-6 shadow-[0_24px_60px_-24px_rgba(19,27,61,0.65)] transition-transform duration-300 hover:-translate-y-1.5 hover:border-emerald-300/60">
                <span className="text-xs font-semibold uppercase tracking-[0.4em] text-sky-300">サジェスト</span>
                <strong className="mt-3 block text-lg text-slate-50">要約 + TODO 5件</strong>
                <p className="mt-3 text-sm text-slate-300">
                  最新のナレッジから背景情報を抽出して提案します。
                </p>
              </div>
              <div className="rounded-3xl border border-white/12 bg-gradient-to-br from-slate-600/40 via-slate-900/60 to-slate-950/90 p-6 shadow-[0_24px_60px_-24px_rgba(19,27,61,0.65)] transition-transform duration-300 hover:-translate-y-1.5 hover:border-emerald-300/60">
                <span className="text-xs font-semibold uppercase tracking-[0.4em] text-sky-300">アクティビティ</span>
                <strong className="mt-3 block text-lg text-slate-50">レビュー完了</strong>
                <p className="mt-3 text-sm text-slate-300">
                  変更差分を自動ハイライト。承認者は1クリックで公開。
                </p>
              </div>
            </div>
          </Reveal>
        </div>

        <div className={`${container} mt-20 grid gap-4 sm:grid-cols-3`}>
          {stats.map(item => (
            <Reveal key={item.label} className="rounded-2xl border border-white/10 bg-white/5 p-8 text-center shadow-[0_24px_60px_-24px_rgba(19,27,61,0.65)]">
              <span className="block text-2xl font-semibold text-white">{item.value}</span>
              <span className="mt-2 block text-sm text-slate-300">{item.label}</span>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="py-28" id="features">
        <div className={container}>
          <Reveal className="mb-16 max-w-2xl space-y-5">
            <h2 className="text-3xl font-semibold text-slate-50 md:text-4xl">プロダクトの特長</h2>
            <p className="text-base text-slate-300 md:text-lg">
              構想フェーズからリリースまで、CodexはAIとの対話をチームのフローに馴染ませます。セキュアでスピーディーな業務変革を実現します。
            </p>
          </Reveal>
          <div className="grid gap-7 md:grid-cols-2 xl:grid-cols-3">
            {features.map(feature => (
              <Reveal
                key={feature.title}
                className="flex h-full flex-col gap-5 rounded-3xl border border-white/10 bg-white/[0.07] p-8 backdrop-blur-xl transition-transform duration-300 hover:-translate-y-1.5 hover:border-sky-300/60"
                delay={80}
              >
                <h3 className="text-xl font-semibold text-white">{feature.title}</h3>
                <p className="text-sm text-slate-300">{feature.description}</p>
                <p className="text-sm text-slate-200/90">{feature.detail}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#0b1020]/90 py-28" id="workflow">
        <div className={`${container} grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]`}>
          <Reveal className="space-y-6">
            <h2 className="text-3xl font-semibold text-white md:text-4xl">
              ライブワークフローでチームが止まらない
            </h2>
            <p className="text-base text-slate-300 md:text-lg">
              CodexはAIエージェントを統合し、マルチステップの業務を滑らかに進めます。視覚的なタイムラインで進捗と依存関係を一目で把握できます。
            </p>
          </Reveal>
          <ol className="grid gap-6">
            {flows.map((flow, index) => (
              <Reveal
                key={flow.title}
                className="relative flex gap-6 overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] p-7 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1.5 hover:border-sky-300/50"
                delay={index * 120}
              >
                <span className="text-sm font-semibold text-emerald-200">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <div className="space-y-3">
                  <h3 className="text-lg font-semibold text-white">{flow.title}</h3>
                  <p className="text-sm text-slate-300">{flow.description}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="py-28" id="faq">
        <div className={`${container} space-y-12`}>
          <Reveal className="max-w-2xl space-y-4">
            <h2 className="text-3xl font-semibold text-white md:text-4xl">よくあるご質問</h2>
            <p className="text-base text-slate-300 md:text-lg">
              エンタープライズでの導入に関する懸念を解消するための情報をご紹介します。
            </p>
          </Reveal>
          <div className="grid gap-5 md:grid-cols-2">
            {faqs.map(item => (
              <Reveal
                key={item.question}
                className="flex h-full flex-col gap-3 rounded-3xl border border-white/10 bg-white/[0.05] p-8 transition-transform duration-300 hover:-translate-y-1.5 hover:border-sky-300/60"
                delay={60}
              >
                <h3 className="text-lg font-semibold text-white">{item.question}</h3>
                <p className="text-sm text-slate-300">{item.answer}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#0b1020]/95 py-28" id="cta">
        <div className={`${container} flex justify-center`}>
          <Reveal className="w-full max-w-3xl rounded-[32px] border border-white/10 bg-gradient-to-br from-sky-400/20 via-indigo-500/10 to-transparent p-12 text-center shadow-[0_32px_90px_-32px_rgba(22,33,82,0.85)]">
            <h2 className="text-3xl font-semibold text-white md:text-4xl">AIとの協働を、もっと自然に。</h2>
            <p className="mt-6 text-base text-slate-200/90 md:text-lg">
              実際のワークフローに合わせたデモンストレーションをご用意しています。まずはお気軽にお問い合わせください。
            </p>
            <div className="mt-10 flex flex-wrap justify-center gap-4">
              <Link href="mailto:hello@codex.ai" className={`${primaryButton} min-w-[210px]`}>
                専任チームに相談する
              </Link>
              <Link
                href="https://example.com/demo"
                className={`${ghostButton} min-w-[210px]`}
                target="_blank"
                rel="noreferrer"
              >
                デモ動画を視聴する
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <footer className="border-t border-white/10 bg-[#04060f]/95 py-14">
        <div className={`${container} flex flex-col gap-8 text-sm text-slate-300 md:flex-row md:items-center md:justify-between`}>
          <div className="space-y-4">
            <Link href="#top" className="flex items-center gap-3" aria-label="Codex">
              <span className="h-6 w-6 rounded-md bg-gradient-to-br from-sky-400 to-emerald-300 shadow-[0_0_18px_rgba(91,140,255,0.65)]" />
              <span className="text-sm font-semibold tracking-[0.28em] text-slate-200">Codex</span>
            </Link>
            <p className="text-xs text-slate-400">© {new Date().getFullYear()} Codex Inc. All rights reserved.</p>
          </div>
          <div className="flex flex-wrap gap-5">
            <Link
              href="https://example.com/security"
              className="transition-colors duration-200 hover:text-slate-100"
              target="_blank"
              rel="noreferrer"
            >
              セキュリティ
            </Link>
            <Link
              href="https://example.com/legal"
              className="transition-colors duration-200 hover:text-slate-100"
              target="_blank"
              rel="noreferrer"
            >
              利用規約
            </Link>
            <Link
              href="https://example.com/privacy"
              className="transition-colors duration-200 hover:text-slate-100"
              target="_blank"
              rel="noreferrer"
            >
              プライバシー
            </Link>
          </div>
        </div>
      </footer>
    </main>
  );
}
