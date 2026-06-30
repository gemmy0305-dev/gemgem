create extension if not exists pgcrypto;

create table if not exists app_users (
  id uuid primary key default gen_random_uuid(),
  login_id text unique not null,
  name text not null,
  role text not null check (role in ('owner', 'staff')),
  password_hash text not null,
  phone_last4 text,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists cs_answers (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references app_users(id) on delete set null,
  user_name text not null,
  customer_name text,
  keyword text not null,
  rough_note text,
  generated_answer text not null,
  created_at timestamptz not null default now()
);

create table if not exists templates (
  id uuid primary key default gen_random_uuid(),
  keyword text not null,
  content text not null,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

insert into templates (keyword, content)
values ('기본 답변', '안녕하세요, 고객님. 문의 주셔서 감사합니다. 확인 후 최대한 빠르게 도와드리겠습니다. 불편을 드린 부분이 있다면 죄송합니다.')
on conflict do nothing;

create index if not exists idx_cs_answers_created_at on cs_answers(created_at desc);
create index if not exists idx_cs_answers_keyword on cs_answers(keyword);
create index if not exists idx_app_users_login_id on app_users(login_id);
