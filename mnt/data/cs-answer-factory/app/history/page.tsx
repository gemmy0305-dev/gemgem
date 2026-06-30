import Link from 'next/link';
import { redirect } from 'next/navigation';
import { getCurrentUser } from '@/lib/auth';
import HistoryClient from './HistoryClient';

export default async function HistoryPage() {
  const user = await getCurrentUser();
  if (!user) redirect('/');
  return (
    <main className="container">
      <header className="header">
        <div>
          <h1>전체 기록</h1>
          <p className="muted">관리자와 직원 모두 생성 기록을 함께 봅니다.</p>
        </div>
        <nav className="nav">
          <Link href="/dashboard">답변 만들기</Link>
          <Link href="/history">전체 기록</Link>
          {user.role === 'owner' && <Link href="/staff">직원 관리</Link>}
        </nav>
      </header>
      <HistoryClient />
    </main>
  );
}
