import glyphs from 'virtual:glyphs';

/** 실제로 쓰는 글꼴과 굵기 (index.html 의 Google Fonts 링크와 맞출 것) */
const FACES = ['400 16px "Black Han Sans"', '400 16px "Noto Sans KR"', '700 16px "Noto Sans KR"'];

/**
 * 게임에서 쓰는 모든 글자의 웹폰트 조각을 미리 받는다.
 * 느린 네트워크에서 화면이 오래 비지 않도록 timeoutMs 가 지나면 그냥 진행한다.
 */
export async function preloadFonts(timeoutMs = 3000): Promise<void> {
  if (!('fonts' in document)) return;
  const all = Promise.all(FACES.map((f) => document.fonts.load(f, glyphs))).then(() => undefined);
  const timeout = new Promise<void>((resolve) => setTimeout(resolve, timeoutMs));
  await Promise.race([all.catch(() => undefined), timeout]);
}
