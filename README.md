# 수도 여권 퀴즈쇼

국기와 나라 이름을 보고 수도를 맞히는 웹 게임입니다.

- 쉬운 나라부터 점점 어려운 나라로 출제 (196개국, 난이도 4단계)
- 정답은 한글·영어 모두 인정 (띄어쓰기·대소문자·악센트 무시)
- 목숨 3개, 초성 힌트 7번 (첫 글자 힌트는 무료)
- Supabase 랭킹 (상위 50명)

## 로컬 실행

```bash
npm install
cp .env.example .env.local   # Supabase 값 입력
npm run dev
npm test
```

## 배포 (무료)

### 1. Supabase (랭킹 저장)
1. https://supabase.com 가입 → **New project** (Free 플랜, 지역은 Northeast Asia (Seoul) 추천)
2. 왼쪽 **SQL Editor** → `supabase/schema.sql` 내용 붙여넣기 → **Run**, 이어서 `supabase/002_unique_nickname.sql`, `supabase/003_tied_rank.sql`, `supabase/004_modes.sql` 도 차례로 **Run** (닉네임 중복 방지·닉네임당 최고 기록 1개·공동 등수·모드별 랭킹)
3. **Project Settings → API** 에서 `Project URL` 과 Publishable key (또는 `anon public` 키) 복사
4. `.env.local` 에 입력
   ```
   VITE_SUPABASE_URL=...
   VITE_SUPABASE_PUBLISHABLE_KEY=...
   ```
   anon 키는 브라우저에 공개되는 용도의 키라 웹에 들어가도 괜찮습니다. 쓰기 권한은 SQL의 RLS 정책(조회·등록만 허용)으로 제한됩니다.

### 2. GitHub
```bash
gh repo create capital-quiz --public --source=. --push
```

### 3. Vercel (웹 호스팅)
1. https://vercel.com 가입 (GitHub 계정으로) → **Add New → Project** → 위 저장소 Import
2. Framework: Vite (자동 인식)
3. **Environment Variables** 에 `VITE_SUPABASE_URL`, `VITE_SUPABASE_PUBLISHABLE_KEY` 추가 → **Deploy**
4. 이후 `git push` 할 때마다 자동 배포

## 참고
- 국기 이미지: https://flagcdn.com
- 닉네임 주인은 처음 그 닉네임을 쓴 브라우저입니다 (브라우저 저장소의 토큰). 브라우저 데이터를 지우거나 다른 기기에서는 같은 닉네임을 쓸 수 없습니다.
- 점수는 브라우저에서 계산하므로 조작을 완전히 막을 수는 없습니다 (닉네임 2~12자, 점수 0~500 제약만 DB에서 검사).
