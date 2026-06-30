import { NextResponse } from 'next/server';
import { requireUser } from '@/lib/auth';
import { supabaseAdmin } from '@/lib/supabaseAdmin';

export async function GET(req: Request) {
  try {
    await requireUser();
    const { searchParams } = new URL(req.url);
    const q = searchParams.get('q') || '';

    let query = supabaseAdmin
      .from('cs_answers')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(200);

    if (q) {
      query = query.or(`customer_name.ilike.%${q}%,keyword.ilike.%${q}%,rough_note.ilike.%${q}%,generated_answer.ilike.%${q}%,user_name.ilike.%${q}%`);
    }

    const { data, error } = await query;
    if (error) return NextResponse.json({ error: error.message }, { status: 500 });
    return NextResponse.json({ answers: data });
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 401 });
  }
}
