# CS 답변공장

네이버 스마트스토어 CS 답변을 100자 이내로 자동 생성하고, 생성 기록을 Supabase에 자동 저장하는 내부용 웹앱입니다.

## 기술

- Next.js
- Supabase DB
- OpenAI API
- Vercel 배포
- GitHub 코드 관리

## 처음 세팅 순서

### 1. Supabase 만들기

1. Supabase에서 새 프로젝트를 만듭니다.
2. SQL Editor를 엽니다.
3. `supabase/schema.sql` 파일 내용을 붙여넣고 실행합니다.

### 2. 환경변수 만들기

프로젝트 루트에 `.env.local` 파일을 만들고 아래처럼 입력합니다.

```env
NEXT_PUBLIC_SUPABASE_URL=수파베이스_프로젝트_URL
SUPABASE_SERVICE_ROLE_KEY=수파베이스_SERVICE_ROLE_KEY
OPENAI_API_KEY=OpenAI_API_KEY
APP_JWT_SECRET=32자_이상_아무_랜덤_문자
```

주의: `SUPABASE_SERVICE_ROLE_KEY`, `OPENAI_API_KEY`는 절대 GitHub에 올리면 안 됩니다.

### 3. 설치

```bash
npm install
```

### 4. 기본 계정 만들기

```bash
npm run seed
```

생성되는 계정:

- 관리자: 아이디 `0000`, 비밀번호 `1234`
- 직원1: 아이디 `0001`, 비밀번호 `1234`

### 5. 실행

```bash
npm run dev
```

브라우저에서 아래 주소로 접속합니다.

```txt
http://localhost:3000
```

## 직원 추가 규칙

관리자로 로그인한 뒤 `직원 관리` 화면에서 직원을 추가합니다.

- 직원 아이디는 자동으로 1씩 증가합니다.
- 예: 0002, 0003, 0004
- 직원 비밀번호는 휴대폰번호 뒷자리 4개입니다.

## 배포

1. GitHub에 이 프로젝트를 올립니다.
2. Vercel에서 GitHub 저장소를 연결합니다.
3. Vercel Project Settings > Environment Variables에 `.env.local`과 같은 값을 입력합니다.
4. Deploy 합니다.

## 디자인 색상

신뢰감을 주는 색 3개만 핵심 색으로 사용합니다.

- 네이비: 안정감, 전문성
- 블루: 신뢰, 기술감
- 그린: 완료, 안심

## 보안 메모

현재는 내부 MVP용 사번 로그인입니다. 실제 대규모 운영 전에는 다음을 권장합니다.

- 비밀번호 초기값 변경
- 직원별 비밀번호 변경 기능 추가
- 2단계 인증 또는 Supabase Auth 전환
- 고객 전화번호/주소/송장번호는 AI 입력값에 넣지 않기
