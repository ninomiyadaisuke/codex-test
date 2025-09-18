import type { Metadata } from 'next';
import { Noto_Sans_JP } from 'next/font/google';
import './globals.css';

const notoSans = Noto_Sans_JP({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-noto-sans'
});

export const metadata: Metadata = {
  title: 'Codex | 次世代AIコラボレーションプラットフォーム',
  description:
    'Codexはチームの創造性を最大化する次世代AIコラボレーションプラットフォームです。ダイナミックなワークフローでアイデアを形にしましょう。'
};

export default function RootLayout({
  children
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ja" className={notoSans.variable}>
      <body>{children}</body>
    </html>
  );
}
