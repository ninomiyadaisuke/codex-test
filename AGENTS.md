# Repository Guidelines
必ず日本語を使って回答してください
## プロジェクト構成とモジュール整理
- CLI コマンドは `commands/` に配置し、各ファイルは `CommandModule` をエクスポートします。例: `plan.ts`。
- ランタイムの中心は `harness/` 配下で、`agent.ts` がエントリーポイントです。
- サンドボックス定義は `sandbox/` にあり、`filesystem.ts` や `network.ts` でポリシーを拡張できます。
- テストは `tests/`、デモシナリオは `scenarios/`、配布済みバンドルは `pkg/@codex-dist/` にあります（編集不可）。
- Next.js 製のランディングページは `app/` と `components/` にあり、Tailwind CSS を使用します。

## ビルド・テスト・開発コマンド
- `pnpm install`: 初回セットアップ。依存関係を解決します。
- `pnpm run dev`: 開発サーバーを `ts-node` 経由で起動しホットリロードします。
- `pnpm run build`: TypeScript をビルドし本番バンドルを生成します。
- `pnpm test`: Mocha/Chai テストを一括実行します（ウォッチは `pnpm test -- --watch`）。
- `pnpm run lint`: ESLint による静的解析。`pnpm run typecheck` で型検証を追加実行できます。

## コーディング規約と命名
- TypeScript は 2 スペースインデント、末尾カンマを基本とし、ESLint/Prettier に従います。
- ファイル名はコマンド単位で `kebab-case`（例: `plan.ts`、`plan.spec.ts`）。変数・関数は camelCase、型・クラスは PascalCase。
- UI では Tailwind ユーティリティを用い、カスタムクラスは `@layer components` で定義してください。

## テスト指針
- テストは `tests/*.spec.ts` に配置し、`describe` で関心事を分離、`expect` で検証します。
- ハッピーパスと失敗パス（承認拒否、サンドボックス制限など）の両方を用意します。
- ファイル I/O やネットワークはスタブを使用し、`tmpdir` や外部リソースに依存しないこと。
- カバレッジ確認が必要な変更では `pnpm test -- --coverage` を推奨します。

## コミットとプルリクエスト方針
- コミットメッセージは命令形・72 文字以内（例: `Add sandbox option flag`）。
- ブランチ名は目的が分かる形式（例: `feat/validate-approvals`）。
- PR では背景、実行したコマンド、検証シナリオ、必要に応じてログやスクリーンショットを添付します。
- 破壊的変更や権限拡張時はリスクとロールバック手順を明記し、少なくとも 1 名のメンテナー承認と CI グリーンを確認してください。

## エージェント作業のヒント
- 大きな作業前に `plan` コマンドで計画を共有し、ステップ完了時は速やかに更新します。
- サンドボックスや承認でブロックされた場合はエラーログと再実行方法を記録し、ユーザーへ報告します。
- リポジトリ探索は `rg`、`rg --files` を優先し、不要な `find`/`grep` は避けてください。
