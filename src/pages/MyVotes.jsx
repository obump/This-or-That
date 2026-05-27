import { Link } from 'react-router-dom';
import { fetchTopics, fetchUserVotes } from '../utils/storage.js';

export default function MyVotes() {
  const topics = fetchTopics();
  const votes = fetchUserVotes();
  const votedTopics = topics
    .map((topic) => ({ topic, vote: votes[topic.id] }))
    .filter((item) => item.vote)
    .sort((a, b) => new Date(b.vote.votedAt) - new Date(a.vote.votedAt));

  return (
    <div className="space-y-5">
      <section className="rough-card overflow-hidden bg-cyanShock text-black">
        <div className="bg-[linear-gradient(135deg,rgba(255,255,255,.34),transparent_45%)] p-4">
          <p className="mb-2 inline-block border-2 border-black bg-void px-2 py-1 text-[11px] font-black text-cyanShock">
            MY VERDICT
          </p>
          <h2 className="font-display text-4xl leading-none">내 선택 기록</h2>
          <p className="mt-2 text-sm font-black">이미 누른 선택은 여기서 조용히 빛납니다.</p>
        </div>
      </section>

      {votedTopics.length === 0 ? (
        <div className="space-y-4 border-4 border-dashed border-bone/25 p-6 text-center">
          <p className="font-black text-bone/70">아직 어떤 지옥도 선택하지 않았습니다.</p>
          <Link to="/topics" className="inline-block border-4 border-black bg-redShock px-4 py-3 font-black text-white">
            첫 선택 하러 가기
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {votedTopics.map(({ topic, vote }, index) => {
            const choiceLabel = vote.choice === 'A' ? topic.optionA : topic.optionB;
            const isA = vote.choice === 'A';
            return (
              <Link
                key={topic.id}
                to={`/debate/${topic.id}`}
                className={`rough-card block ${index % 2 ? 'rotate-1' : '-rotate-1'} overflow-hidden bg-bone text-black`}
              >
                <div className={`h-2 ${isA ? 'bg-cyanShock' : 'bg-redShock'}`} />
                <div className="p-4">
                  <div className="mb-3 flex items-center justify-between gap-2">
                    <span className="text-xs font-black">{topic.category}</span>
                    <span className={`border-2 border-black px-2 py-1 text-xs font-black ${isA ? 'bg-cyanShock' : 'bg-redShock text-white'}`}>
                      {vote.choice} 선택
                    </span>
                  </div>
                  <h3 className="text-lg font-black leading-tight">{topic.title}</h3>
                  <p className="mt-2 text-sm font-black text-black/70">{choiceLabel}</p>
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
