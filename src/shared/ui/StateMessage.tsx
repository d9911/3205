import s from './StateMessage.module.css';

type Props = { text: string; tone?: 'neutral' | 'error'; action?: { label: string; onClick: () => void } };

export function StateMessage({ text, tone = 'neutral', action }: Props) {
  return (
    <div className={s.box} role={tone === 'error' ? 'alert' : 'status'} data-tone={tone}>
      {tone === 'neutral' && <span className={s.spinner} aria-hidden='true' />}
      <p>{text}</p>
      {action && (
        <button type='button' className='button' onClick={action.onClick}>
          {action.label}
        </button>
      )}
    </div>
  );
}
