import { Link } from 'react-router-dom';

export default function TopicCard({ topic, skew = 'rotate-0' }) {
  return (
    <Link
      to={`/debate/${topic.id}`}
      className={`rough-card group block ${skew} overflow-hidden bg-bone text-black transition hover:animate-wiggle active:scale-[.98]`}
    >
      <div className="flex min-h-[122px]">
        <div className="w-3 shrink-0 bg-cyanShock group-even:bg-redShock" />
        <div className="flex-1 p-4">
          <div className="mb-3 flex items-center justify-between gap-2">
            <span className="border-2 border-black bg-void px-2 py-1 text-[11px] font-black text-cyanShock">{topic.category}</span>
            <span className="rounded-full border-2 border-black bg-white px-2 py-1 text-[11px] font-black">{topic.participants.toLocaleString()}명</span>
          </div>
          <h3 className="text-lg font-black leading-tight">{topic.title}</h3>
          <p className="mt-2 text-sm font-bold leading-relaxed text-black/66">{topic.description}</p>
        </div>
      </div>
    </Link>
  );
}
