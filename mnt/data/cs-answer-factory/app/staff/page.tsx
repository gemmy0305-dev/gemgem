import Link from 'next/link';
import { redirect } from 'next/navigation';
import { getCurrentUser } from '@/lib/auth';
import StaffClient from './StaffClient';

export default async function StaffPage() {
  const user = await getCurrentUser();
  if (!user) redirect('/');
  if (user.role !== 'owner') redirect('/dashboard');
  return (
    <main className="container">
      <header className="header">
        <div>
          <h1>직원 관리</h1>
          <p className="muted">직원을 추가하면 아이디가 자동으로 1씩 증가합니다.</p>
        </div>
        <nav className="nav">
          <Link href="/dashboard">답변 만들기</Link>
          <Link href="/history">전체 기록</Link>
          <Link href="/staff">직원 관리</Link>
        </nav>
      </header>
      <StaffClient />
    </main>
  );
}
