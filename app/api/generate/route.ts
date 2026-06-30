import { NextResponse } from 'next/server';
import OpenAI from 'openai';
import { requireUser } from '@/lib/auth';
import { supabaseAdmin } from '@/lib/supabaseAdmin';
import { DEFAULT_ANSWER } from '@/lib/keywords';

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

export async function POST(req: Request) {
  try {
    const user = await requireUser();
    const { customerName, keyword, note } = await req.json();
    if (!keyword) return NextResponse.json({ error: '키워드를 선택하세요.' }, { status: 400 });

    let answer = DEFAULT_ANSWER;

    if (process.env.OPENAI_API_KEY) {
      const response = await openai.responses.create({
        model: 'gpt-4.1-mini',
        input: [
          {
            role: 'system',
            content: '너는 네이버 스마트스토어 CS 답변 작성 도우미야. 고객에게 바로 보낼 수 있는 답변만 써. 한글 100자 이내로 써. 친절하지만 과장하지 마. 확정되지 않은 배송일, 재입고일, 보상은 지어내지 마. 사과가 필요한 상황이면 자연스럽게 사과해.'
          },
          {
            role: 'user',
            content: `구매자 이름: ${customerName || '고객'}\n문의 키워드: ${keyword}\n대략 내용: ${note || '내용 없음'}\n답변을 작성해줘.`
          }
        ]
      });
      answer = response.output_text.trim().slice(0, 160);
    }

    const { data, error } = await supabaseAdmin.from('cs_answers').insert({
      user_id: user.id,
      user_name: user.name,
      customer_name: customerName || null,
      keyword,
      rough_note: note || null,
      generated_answer: answer
    }).select().single();

    if (error) return NextResponse.json({ error: error.message }, { status: 500 });
    return NextResponse.json({ answer, saved: data });
  } catch (e: any) {
    return NextResponse.json({ error: e.message || '오류가 발생했습니다.' }, { status: 401 });
  }
}
