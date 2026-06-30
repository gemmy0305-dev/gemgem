'use client';

import { useState } from 'react';

export default function DashboardClient({ keywords }: { keywords: string[]; userName: string }) {
  const [customerName, setCustomerName] = useState('');
  const [keyword, setKeyword] = useState(keywords[0]);
  const [note, setNote] = useState('');
  const [answer, setAnswer] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  async function generate() {
    setLoading(true);
    setMessage('');
    const res = await fetch('/api/generate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ customerName, keyword, note })
    });
    const data = await res.json();
    setLoading(false);
    if (!res.ok) {
      setMessage(data.error || '답변 생성에 실패했습니다.');
      return;
    }
    setAnswer(data.answer);
    setMessage('자동 저장 완료');
  }

  async function copy() {
    await navigator.clipboard.writeText(answer);
    setMessage('복사 완료');
  }

  return (
    <section className="grid">
      <div className="card panel">
        <div className="form">
          <div>
            <label>구매자 이름</label>
            <input value={customerName} onChange={(e) => setCustomerName(e.target.value)} placeholder="예: 김지은" />
          </div>
          <div>
            <label>문의 키워드</label>
            <select value={keyword} onChange={(e) => setKeyword(e.target.value)}>
              {keywords.map((k) => <option key={k} value={k}>{k}</option>)}
            </select>
          </div>
          <div>
            <label>대략적인 내용</label>
            <textarea value={note} onChange={(e) => setNote(e.target.value)} placeholder="예: 아 미안ㅋㅋ 매진이야" />
          </div>
          <button className="btn btnPrimary" onClick={generate} disabled={loading}>{loading ? '만드는 중...' : 'AI 답변 만들기'}</button>
          {message && <p className="muted">{message}</p>}
        </div>
      </div>
      <div className="card panel">
        <label>생성 결과</label>
        <div className="resultBox">{answer || '여기에 고객에게 보낼 답변이 표시됩니다.'}</div>
        <div className="actions">
          <button className="btn btnGreen" onClick={copy} disabled={!answer}>복사하기</button>
          <button className="btn btnGhost" onClick={() => setAnswer('')}>비우기</button>
        </div>
      </div>
    </section>
  );
}
