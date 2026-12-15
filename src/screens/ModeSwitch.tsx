import { MODES, MODE_DESC, MODE_LABEL } from '../game/modes';
import type { Mode } from '../game/types';

interface Props {
  value: Mode;
  onChange: (m: Mode) => void;
  /** cover: 남색 표지 위, paper: 종이 화면 위 */
  tone?: 'cover' | 'paper';
  withDesc?: boolean;
  label: string;
}

/** 수도 맞히기 / 나라 맞히기 전환 */
export function ModeSwitch({ value, onChange, tone = 'cover', withDesc = false, label }: Props) {
  return (
    <div className={`mode-switch mode-switch--${tone}`} role="radiogroup" aria-label={label}>
      {MODES.map((m) => (
        <button
          key={m}
          type="button"
          role="radio"
          aria-checked={value === m}
          className={value === m ? 'mode-opt is-on' : 'mode-opt'}
          onClick={() => onChange(m)}
        >
          <span className="mode-name">{MODE_LABEL[m]}</span>
          {withDesc && <span className="mode-desc">{MODE_DESC[m]}</span>}
        </button>
      ))}
    </div>
  );
}
