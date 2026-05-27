import { Link } from 'react-router-dom';
import TopicCard from '../components/TopicCard.jsx';
import { fetchCurrentUser, fetchTopics } from '../utils/storage.js';

export default function Home() {
  const topics = fetchTopics();
  const currentUser = fetchCurrentUser();
  const popularTopics = [...topics].sort((a, b) => b.participants - a.participants).slice(0, 3);

  return (
    <div className="space-y-7">
      <section className="noise-overlay relative -mx-4 -mt-3 min-h-[520px] overflow-hidden border-b-4 border-black px-4 pb-7 pt-8">
        <img
          src="/assets/debate-arena.png"
          alt=""
          className="absolute inset-0 h-full w-full object-cover opacity-65 saturate-125"
        />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_22%,rgba(255,209,102,.16),transparent_28%),linear-gradient(180deg,rgba(0,0,0,.08),rgba(0,0,0,.66)_58%,#14171d_100%)]" />
        <div className="relative z-10 flex min-h-[475px] flex-col justify-between">
          <div className="pt-4">
            <p className="inline-block rotate-[-2deg] border-4 border-black bg-warning px-3 py-1 text-sm font-black text-black shadow-brutal">
              둘 중 하나는 반드시 골라야 한다
            </p>
            <h2 className="mt-5 font-display text-7xl leading-[.82] text-bone [text-shadow:5px_5px_0_#000,0_0_30px_rgba(0,245,212,.2)]">
              사망
              <br />
              토론
            </h2>
            <div className="mt-4 flex gap-2">
              <span className="h-3 w-16 border-2 border-black bg-cyanShock shadow-[3px_3px_0_#000]" />
              <span className="h-3 w-16 border-2 border-black bg-redShock shadow-[3px_3px_0_#000]" />
            </div>
          </div>
          <div className="ink-panel rounded-none p-4">
            {currentUser && (
              <p className="mb-2 text-sm font-black text-cyanShock">{currentUser.nickname} 님 입장 완료</p>
            )}
            <p className="max-w-[18rem] text-lg font-black leading-tight text-bone">
              웃기지만 피할 수 없는 양자택일. 오늘도 논리는 반쯤만 챙기세요.
            </p>
            <Link
              to="/topics"
              className="mt-4 block min-h-14 border-4 border-black bg-cyanShock px-5 py-3 text-center text-lg font-black text-black shadow-[6px_6px_0_#ff3157] transition hover:animate-wiggle active:scale-95"
            >
              토론 시작하기
            </Link>
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex items-end justify-between">
          <h2 className="font-display text-3xl">오늘의 인기 토론</h2>
          <Link to="/topics" className="text-sm font-black text-cyanShock">
            전체 보기
          </Link>
        </div>
        <div className="space-y-4">
          {popularTopics.map((topic, index) => (
            <TopicCard key={topic.id} topic={topic} skew={index % 2 ? 'rotate-1' : '-rotate-1'} />
          ))}
        </div>
      </section>
    </div>
  );
}
