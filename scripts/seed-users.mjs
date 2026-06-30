import bcrypt from 'bcryptjs';
import { createClient } from '@supabase/supabase-js';
import 'dotenv/config';

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
if (!url || !key) throw new Error('환경변수가 없습니다. .env.local을 확인하세요.');
const supabase = createClient(url, key, { auth: { persistSession: false } });

const users = [
  { login_id: '0000', name: '관리자', role: 'owner', password: '1234', phone_last4: null },
  { login_id: '0001', name: '직원1', role: 'staff', password: '1234', phone_last4: null }
];

for (const u of users) {
  const password_hash = await bcrypt.hash(u.password, 10);
  const { error } = await supabase.from('app_users').upsert({
    login_id: u.login_id,
    name: u.name,
    role: u.role,
    password_hash,
    phone_last4: u.phone_last4,
    is_active: true
  }, { onConflict: 'login_id' });
  if (error) throw error;
  console.log(`${u.login_id} 생성/수정 완료`);
}
