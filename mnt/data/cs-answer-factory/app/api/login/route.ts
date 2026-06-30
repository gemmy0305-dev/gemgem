import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import { supabaseAdmin } from '@/lib/supabaseAdmin';
import { createSession } from '@/lib/auth';

export async function POST(req: Request) {
  const { loginId, password } = await req.json();
  if (!loginId || !password) return NextResponse.json({ error: 'missing' }, { status: 400 });

  const { data: user, error } = await supabaseAdmin
    .from('app_users')
    .select('id, login_id, name, role, password_hash, is_active')
    .eq('login_id', loginId)
    .single();

  if (error || !user || !user.is_active) return NextResponse.json({ error: 'invalid' }, { status: 401 });

  const ok = await bcrypt.compare(password, user.password_hash);
  if (!ok) return NextResponse.json({ error: 'invalid' }, { status: 401 });

  await createSession({ id: user.id, login_id: user.login_id, name: user.name, role: user.role });
  return NextResponse.json({ ok: true });
}
