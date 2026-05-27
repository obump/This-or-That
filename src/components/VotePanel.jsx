export default function VotePanel({ label, choice, color, selected, disabled, onVote }) {
  const styles =
    color === 'cyan'
      ? 'bg-[linear-gradient(135deg,#00f5d4,#79fff0)] text-black shadow-cyan'
      : 'bg-[linear-gradient(135deg,#ff3157,#ff7a58)] text-white shadow-red';

  return (
    <button
      type="button"
      disabled={disabled}
      onClick={() => onVote(choice)}
      className={[
        'rough-card min-h-36 w-full overflow-hidden p-4 text-left transition active:animate-shock disabled:cursor-default',
        styles,
        selected ? 'animate-shock ring-4 ring-warning' : 'hover:animate-wiggle',
      ].join(' ')}
    >
      <div className="flex items-start justify-between gap-3">
        <span className="inline-grid h-12 w-12 shrink-0 place-items-center border-4 border-black bg-bone font-display text-4xl text-black shadow-[3px_3px_0_#000]">
          {choice}
        </span>
        {selected && (
          <span className="rotate-2 border-2 border-black bg-warning px-2 py-1 text-xs font-black text-black">
            선택 완료
          </span>
        )}
      </div>
      <p className="mt-5 text-2xl font-black leading-tight [text-shadow:2px_2px_0_rgba(0,0,0,.22)]">{label}</p>
      <div className="mt-4 h-2 w-20 border-2 border-black bg-void/85" />
    </button>
  );
}
