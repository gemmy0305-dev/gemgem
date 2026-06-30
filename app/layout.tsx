import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'CS 답변공장',
  description: '스마트스토어 CS 답변 자동 생성 도구'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
