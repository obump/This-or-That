export default function ResultBar({ label, value, total, color }) {
  const percent = total ? Math.round((value / total) * 100) : 0;
  const fill = color === 'cyan' ? 'bg-cyanShock shadow-cyan' : 'bg-redShock shadow-red';

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between text-sm font-black">
        <span>{label}</span>
        <span>{percent}%</span>
      </div>
      <div className="h-8 overflow-hidden border-4 border-black bg-black shadow-[inset_0_0_0_2px_rgba(255,255,255,.08)]">
        <div
          className={`h-full ${fill} transition-[width] duration-700 ease-out`}
          style={{ width: `${percent}%` }}
        />
      </div>
      <p className="text-xs font-bold text-bone/60">{value.toLocaleString()}표</p>
    </div>
  );
}
