import Link from 'next/link';
import { redirect } from 'next/navigation';
import { getCurrentUser } from '@/lib/auth';
import { CS_KEYWORDS } from '@/lib/keywords';
import DashboardClient from './DashboardClient';

export default async function DashboardPage() {
  const user = await getCurrentUser();
  if (!user) redirect('/');
  return (
    <main className="container">
      <header className="header">
        <div>
          <h1>답변 만들기</h1>
          <p className="muted">{user.name}님, 오늘도 CS를 빠르게 처리해요.</p>
        </div>
        <nav className="nav">
          <Link href="/dashboard">답변 만들기</Link>
          <Link href="/history">전체 기록</Link>
          {user.role === 'owner' && <Link href="/staff">직원 관리</Link>}
        </nav>
      </header>
      <DashboardClient keywords={CS_KEYWORDS} userName={user.name} />
    </main>
  );
}
