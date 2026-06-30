'use client';

import { useEffect, useState } from 'react';

type Staff = { id: string; login_id: string; name: string; role: string; phone_last4: string | null; created_at: string; };

export default function StaffClient() {
  const [staff, setStaff] = useState<Staff[]>([]);
  const [name, setName] = useState('');
  const [phoneLast4, setPhoneLast4] = useState('');
  const [message, setMessage] = useState('');

  async function load() {
    const res = await fetch('/api/staff');
    const data = await res.json();
    setStaff(data.staff || []);
  }

  async function add() {
    setMessage('');
    const res = await fetch('/api/staff', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, phoneLast4 })
    });
    const data = await res.json();
    if (!res.ok) { setMessage(data.error || '추가 실패'); return; }
    setMessage(`직원 추가 완료: 아이디 ${data.login_id}, 비밀번호 ${phoneLast4}`);
    setName(''); setPhoneLast4(''); load();
  }

  useEffect(() => { load(); }, []);

  return (
    <section className="grid">
      <div className="card panel form">
        <div>
          <label>직원 이름</label>
          <input value={name} onChange={(e) => setName(e.target.value)} placeholder="예: 직원2" />
        </div>
        <div>
          <label>휴대폰번호 뒷자리 4개</label>
          <input value={phoneLast4} onChange={(e) => setPhoneLast4(e.target.value.replace(/\D/g, '').slice(0,4))} placeholder="예: 6789" />
        </div>
        <button className="btn btnPrimary" onClick={add}>직원 추가</button>
        {message && <p className="muted">{message}</p>}
      </div>
      <div className="card panel">
        <table className="table">
          <thead><tr><th>아이디</th><th>이름</th><th>권한</th><th>비밀번호 기준</th></tr></thead>
          <tbody>
            {staff.map((s) => <tr key={s.id}><td>{s.login_id}</td><td>{s.name}</td><td>{s.role}</td><td>{s.login_id === '0000' || s.login_id === '0001' ? '초기 1234' : s.phone_last4}</td></tr>)}
          </tbody>
        </table>
      </div>
    </section>
  );
}
