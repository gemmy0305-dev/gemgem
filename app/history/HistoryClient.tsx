'use client';

import { useEffect, useState } from 'react';

type Answer = {
  id: string;
  user_name: string;
  customer_name: string | null;
  keyword: string;
  rough_note: string | null;
  generated_answer: string;
  created_at: string;
};

export default function HistoryClient() {
  const [q, setQ] = useState('');
  const [answers, setAnswers] = useState<Answer[]>([]);

  async function load() {
    const res = await fetch(`/api/answers?q=${encodeURIComponent(q)}`);
    const data = await res.json();
    setAnswers(data.answers || []);
  }

  useEffect(() => { load(); }, []);

  return (
    <section className="card panel">
      <div className="actions" style={{ marginBottom: 16 }}>
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="고객명, 키워드, 작성자로 검색" />
        <button className="btn btnNavy" onClick={load}>검색</button>
      </div>
      <table className="table">
        <thead>
          <tr><th>시간</th><th>작성자</th><th>고객명</th><th>키워드</th><th>답변</th><th></th></tr>
        </thead>
        <tbody>
          {answers.map((a) => (
            <tr key={a.id}>
              <td>{new Date(a.created_at).toLocaleString('ko-KR')}</td>
              <td>{a.user_name}</td>
              <td>{a.customer_name || '-'}</td>
              <td><span className="badge">{a.keyword}</span></td>
              <td>{a.generated_answer}</td>
              <td><button className="btn btnGhost" onClick={() => navigator.clipboard.writeText(a.generated_answer)}>복사</button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
