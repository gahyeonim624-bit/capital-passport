import { useEffect, useRef, useState } from 'react';
import { MODE_LABEL } from '../game/modes';
import type { Mode } from '../game/types';

export const HOWTO_SKIP_KEY = 'capital-quiz:skip-howto';

interface Props {
  open: boolean;
  mode: Mode;
  onConfirm: () => void;
  onCancel: () => void;
}

/** 게임 시작 전 간단한 게임 방법 팝업 */
export function HowToDialog({ open, mode, onConfirm, onCancel }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  const [skip, setSkip] = useState(false);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  const confirm = () => {
    if (skip) localStorage.setItem(HOWTO_SKIP_KEY, '1');
    onConfirm();
  };

  return (
    <dialog
      ref={ref}
      className="howto"
      aria-labelledby="howto-title"
      onCancel={(e) => { e.preventDefault(); onCancel(); }}
      onClick={(e) => { if (e.target === ref.current) onCancel(); }}
    >
      <div className="howto-head">
        <h2 id="howto-title" className="display">게임 방법</h2>
        <span className="caps" style={{ color: 'var(--gold)' }}>{MODE_LABEL[mode]}</span>
      </div>
      <div className="howto-body">
        <ol className="howto-steps">
          <li><span className="n display">1</span>{mode === 'capital'
            ? <span>국기와 나라 이름을 보고 <b>수도</b>를 입력하세요. <b>한글·영어</b> 모두 정답이에요.</span>
            : <span><b>국기</b>만 보고 <b>나라 이름</b>을 입력하세요. <b>한글·영어</b> 모두 정답이에요.</span>}</li>
          <li><span className="n display">2</span><span>맞히면 <b>입국 도장</b>을 하나 받아요. 받은 도장 수가 점수예요.</span></li>
          <li><span className="n display">3</span><span>목숨은 <b>3개</b>. 세 번 틀리면 여행이 끝나요.</span></li>
          <li><span className="n display">4</span><span>막히면 <b>초성 힌트</b>, 그래도 모르겠으면 <b>첫 글자</b>까지(무료)! 초성 힌트는 한 게임에 7번 쓸 수 있어요.</span></li>
          <li><span className="n display">5</span><span>쉬운 나라부터 점점 어려워져요. 명예의 전당에 도전하세요!</span></li>
        </ol>
        <label className="howto-skip">
          <input type="checkbox" checked={skip} onChange={(e) => setSkip(e.target.checked)} />
          다음부터 보지 않기
        </label>
        <button type="button" className="btn btn--quiz" onClick={confirm} autoFocus>시작하기</button>
      </div>
    </dialog>
  );
}
