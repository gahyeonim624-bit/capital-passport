# 수도 맞히기 게임 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 국기+나라 이름을 보고 수도를 입력하는 무한 퀴즈(목숨 3, 초성 힌트 3, 난이도 순 출제)와 Supabase 공개 랭킹을 Vercel에 배포한다.

**Architecture:** Vite+React+TS 단일 페이지. 순수 로직(정규화·초성·판정·덱·리듀서)은 `src/game/`에 두고 Vitest로 검증. 화면은 `src/screens/`, Supabase 접근은 `src/lib/ranking.ts` 한 곳.

**Tech Stack:** Vite, React 18, TypeScript, Vitest, @supabase/supabase-js

**Spec:** `docs/superpowers/specs/2026-12-14-capital-quiz-design.md`

## Global Constraints
- 닉네임 2~12자 (앞뒤 공백 제거 후), localStorage 키 `capital-quiz:nickname`
- 점수 0~500, 점수 = 맞힌 문제 수, 힌트 감점 없음
- 목숨 3, 힌트 게임당 3, 문제당 힌트 1번
- 난이도 1→2→3→4 순서, 등급 내 무작위·중복 없음, 다 소진 시 전체 재셔플
- 오답/모르겠어요 → 정답 1.5초 표시 후 다음 문제
- 국기 `https://flagcdn.com/w320/{code}.png` (code 소문자)
- 랭킹 상위 50, 점수 내림차순 → created_at 오름차순
- 환경변수 `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`

## Review Focus
- 한글 입력 조합 중 Enter(IME `isComposing`) → 마지막 글자 누락/이중 제출 없어야 함 (Task 4에서 `isComposing` 체크)
- 빈 입력 제출 → 오답 처리하지 않고 무시 (Task 2 테스트)
- 정답 표시 1.5초 동안 재제출 → 무시 (Task 2 리듀서 `phase !== 'asking'` 테스트)
- Supabase 미설정/네트워크 실패 → 게임은 정상, 결과 화면에 "랭킹 등록 실패" 표시 (Task 5)
- 국기 이미지 로드 실패 → 나라 이름만 표시 (Task 4 `onError`)

---

### Task 1: 프로젝트 생성 + 텍스트 유틸

**Files:**
- Create: Vite React-TS 스캐폴드 (루트), `src/game/text.ts`, `src/game/text.test.ts`

**Interfaces:**
- Produces: `normalize(s: string): string`, `toChoseong(s: string): string`, `isCorrect(input: string, country: Country): boolean` (Country는 Task 2의 타입; 이 태스크에서 `src/game/types.ts`에 정의)
- `types.ts`: `interface Country { code: string; nameKo: string; nameEn: string; capitalKo: string[]; capitalEn: string[]; tier: 1|2|3|4 }`

- [ ] `npm create vite@latest . -- --template react-ts`, `npm i @supabase/supabase-js`, `npm i -D vitest`, `"test": "vitest run"`; `git init`
- [ ] 실패 테스트 작성:
  - `normalize(' São Tomé ') === 'saotome'`, `normalize('Port-au-Prince') === 'portauprince'`, `normalize('부에노스 아이레스') === '부에노스아이레스'`, `normalize("N'Djamena") === 'ndjamena'`
  - `toChoseong('서울') === 'ㅅㅇ'`, `toChoseong('부에노스 아이레스') === 'ㅂㅇㄴㅅ ㅇㅇㄹㅅ'`
  - `isCorrect('키예프', ukraine)`, `isCorrect('KIEV', ukraine)`, `isCorrect('kyiv ', ukraine)` true; `isCorrect('', ukraine)` false; `isCorrect('모스크바', ukraine)` false
- [ ] 실행 → FAIL
- [ ] 구현: normalize = NFD 후 결합 악센트(U+0300–036F) 제거 → NFC → 소문자 → `[\s\-.'’]` 제거. 초성 = 음절(0xAC00–0xD7A3) `(code-0xAC00)/588` 인덱스로 19개 초성표 조회, 그 외 문자 유지.
- [ ] 실행 → PASS, 커밋

### Task 2: 나라 데이터 + 덱 + 게임 리듀서

**Files:**
- Create: `src/game/countries.ts`, `src/game/deck.ts`, `src/game/reducer.ts`, `src/game/deck.test.ts`, `src/game/reducer.test.ts`, `src/game/countries.test.ts`

**Interfaces:**
- Produces: `COUNTRIES: Country[]`; `buildDeck(countries: Country[], rand?: () => number): Country[]` (등급 1→4 순, 등급 내 셔플); `reshuffle(countries, rand?)`: 전체 셔플
- `GameState { deck: Country[]; index: number; score: number; lives: number; hintsLeft: number; hintShown: boolean; phase: 'asking'|'correct'|'wrong'|'over'; lastAnswer?: string }`
- `Action = {type:'submit'; input:string} | {type:'giveUp'} | {type:'hint'} | {type:'next'}`
- `initialState(countries: Country[], rand?): GameState`, `gameReducer(s, a): GameState`

- [ ] 데이터: UN 193개국 + 바티칸·대만·코소보·팔레스타인. 등급 1 ≈ 30(한국·일본·미국·프랑스 등), 2 ≈ 50, 3 ≈ 60, 4 = 나머지. 다수 수도/다른 표기 포함(볼리비아 수크레/라파스, 남아공 프리토리아/케이프타운/블룸폰테인, 말레이시아 쿠알라룸푸르, 우크라이나 키이우/키예프 등).
- [ ] 실패 테스트:
  - countries: code 중복 없음, 모든 항목 capitalKo·capitalEn 비어있지 않음, 각 등급 ≥ 20개
  - deck: 결과 길이 = 입력 길이, tier 비감소 순서
  - reducer: 정답 submit → score+1, phase 'correct'; 오답 → lives-1, phase 'wrong'; 빈 입력 → 상태 불변; lives 1에서 오답 → phase 'over'; hint → hintsLeft-1, hintShown true; 같은 문제 hint 두 번 → 두 번째 불변; hintsLeft 0 → 불변; phase 'correct'에서 submit → 불변; next → index+1, hintShown false, phase 'asking'; 덱 끝에서 next → 새 셔플 덱, index 0
- [ ] 실행 → FAIL → 구현 → PASS, 커밋

### Task 3: 랭킹 모듈 + SQL

**Files:**
- Create: `supabase/schema.sql`, `src/lib/ranking.ts`, `.env.example`

**Interfaces:**
- Produces: `submitScore(nickname: string, score: number): Promise<{ rank: number } | null>`, `fetchTop(limit = 50): Promise<ScoreRow[] | null>`, `ScoreRow { nickname: string; score: number; created_at: string }`; 클라이언트 미설정/에러 시 null

- [ ] schema.sql: 테이블 + check(char_length(trim(nickname)) between 2 and 12, score between 0 and 500), RLS enable, anon select/insert 정책, `(score desc, created_at asc)` 인덱스
- [ ] rank = `score > 내 점수` count(head:true) + 1
- [ ] `npx tsc --noEmit` 통과, 커밋

### Task 4: 화면

**Files:**
- Create: `src/screens/StartScreen.tsx`, `GameScreen.tsx`, `ResultScreen.tsx`, `RankingList.tsx`; Modify: `src/App.tsx`, `src/index.css`

**Interfaces:** Consumes Task 1–3 전부.

- [ ] Start: 닉네임 검증(2~12자) 후 시작, localStorage 저장/불러오기, 랭킹 보기
- [ ] Game: 점수·하트, 국기(onError 숨김)+나라 이름, 입력(autoFocus, Enter 시 `e.nativeEvent.isComposing`이면 무시), 힌트 버튼 "초성 힌트 (n)", 모르겠어요; phase correct/wrong이면 정답 표시 후 1500ms(정답은 700ms) 뒤 `next`; over면 Result로
- [ ] Result: 마운트 시 1회 submitScore(StrictMode 이중 호출 방지 ref), 순위 또는 실패 문구, RankingList, 다시 하기
- [ ] `npm run build` 성공, `npm run dev`로 수동 플레이 확인, 커밋

### Task 5: 배포

- [ ] README에 Supabase/Vercel 설정 순서 기재
- [ ] 사용자: Supabase 프로젝트 생성 → schema.sql 실행 → URL/anon key를 `.env.local`에 → 로컬에서 랭킹 등록 확인
- [ ] GitHub 저장소 생성·푸시(`gh repo create`), Vercel import + 환경변수 등록 → 배포 URL에서 한 판 플레이·랭킹 확인
