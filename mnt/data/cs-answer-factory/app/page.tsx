'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
  const router = useRouter();
  const [loginId, setLoginId] = useState('0000');
  const [password, setPassword] = useState('1234');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function login(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError('');
    const res = await fetch('/api/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ loginId, password })
    });
    setLoading(false);
    if (!res.ok) {
      setError('아이디 또는 비밀번호가 맞지 않습니다.');
      return;
    }
    router.push('/dashboard');
  }

  return (
    <main className="loginWrap">
      <section className="card loginCard">
        <div className="brand">
          <div className="logo">CS</div>
          <div>
            <h1>CS 답변공장</h1>
            <p className="muted">스마트스토어 문의 답변을 빠르게 만들어요.</p>
          </div>
        </div>
        <form className="form" onSubmit={login}>
          <div>
            <label>아이디</label>
            <input value={loginId} onChange={(e) => setLoginId(e.target.value)} placeholder="0000" />
          </div>
          <div>
            <label>비밀번호</label>
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="1234" />
          </div>
          {error && <p className="error">{error}</p>}
          <button className="btn btnPrimary" disabled={loading}>{loading ? '로그인 중...' : '로그인'}</button>
        </form>
      </section>
    </main>
  );
}
