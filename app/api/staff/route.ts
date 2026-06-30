import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import { requireUser } from '@/lib/auth';
import { supabaseAdmin } from '@/lib/supabaseAdmin';

export async function GET() {
  try {
    const user = await requireUser();
    if (user.role !== 'owner') return NextResponse.json({ error: '권한 없음' }, { status: 403 });
    const { data, error } = await supabaseAdmin
      .from('app_users')
      .select('id, login_id, name, role, phone_last4, created_at')
      .order('login_id', { ascending: true });
    if (error) return NextResponse.json({ error: error.message }, { status: 500 });
    return NextResponse.json({ staff: data });
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 401 });
  }
}

export async function POST(req: Request) {
  try {
    const user = await requireUser();
    if (user.role !== 'owner') return NextResponse.json({ error: '권한 없음' }, { status: 403 });

    const { name, phoneLast4 } = await req.json();
    if (!name || !/^\d{4}$/.test(phoneLast4)) {
      return NextResponse.json({ error: '이름과 휴대폰 뒷자리 4개가 필요합니다.' }, { status: 400 });
    }

    const { data: rows, error: listError } = await supabaseAdmin
      .from('app_users')
      .select('login_id')
      .order('login_id', { ascending: false })
      .limit(1);
    if (listError) return NextResponse.json({ error: listError.message }, { status: 500 });

    const maxId = rows?.[0]?.login_id ? parseInt(rows[0].login_id, 10) : 1;
    const nextLoginId = String(maxId + 1).padStart(4, '0');
    const password_hash = await bcrypt.hash(phoneLast4, 10);

    const { data, error } = await supabaseAdmin.from('app_users').insert({
      login_id: nextLoginId,
      name,
      role: 'staff',
      phone_last4: phoneLast4,
      password_hash,
      is_active: true
    }).select('login_id').single();

    if (error) return NextResponse.json({ error: error.message }, { status: 500 });
    return NextResponse.json({ login_id: data.login_id });
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 401 });
  }
}
