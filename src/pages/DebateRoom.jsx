import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import CommentBox from '../components/CommentBox.jsx';
import ResultBar from '../components/ResultBar.jsx';
import VotePanel from '../components/VotePanel.jsx';
import {
  fetchComments,
  fetchCurrentUser,
  fetchTopics,
  fetchUserVote,
  fetchVoteTotals,
  saveComment,
  saveUserVote,
} from '../utils/storage.js';

export default function DebateRoom() {
  const { topicId } = useParams();
  const topics = fetchTopics();
  const currentUser = fetchCurrentUser();
  const topic = useMemo(() => topics.find((item) => item.id === topicId), [topicId]);
  const [userVote, setUserVote] = useState(() => (topic ? fetchUserVote(topic.id) : null));
  const [totals, setTotals] = useState(() => (topic ? fetchVoteTotals(topic) : { A: 0, B: 0 }));
  const [comments, setComments] = useState(() => (topic ? fetchComments(topic.id) : []));

  if (!topic) {
    return (
      <div className="space-y-4 text-center">
        <p className="text-2xl font-black">사라진 토론입니다.</p>
        <Link to="/topics" className="inline-block border-4 border-black bg-cyanShock px-4 py-3 font-black text-black">
          토론장으로
        </Link>
      </div>
    );
  }

  function handleVote(choice) {
    if (userVote) return;
    const nextVote = saveUserVote(topic.id, choice);
    setUserVote(nextVote);
    setTotals(fetchVoteTotals(topic));
  }

  function handleCommentSubmit(comment) {
    const nextComment = saveComment(topic.id, {
      ...comment,
      userId: currentUser?.id ?? null,
    });
    setComments((current) => [nextComment, ...current]);
  }

  const totalVotes = totals.A + totals.B;

  return (
    <div className="space-y-5">
      <section className="rough-card overflow-hidden bg-bone text-black">
        <div className="h-3 bg-[linear-gradient(90deg,#00f5d4_0_50%,#ff3157_50%_100%)]" />
        <div className="p-4">
        <div className="mb-3 flex items-center justify-between">
          <span className="border-2 border-black bg-void px-2 py-1 text-xs font-black text-cyanShock">{topic.category}</span>
          <span className="text-xs font-black">{totalVotes.toLocaleString()}표 진행 중</span>
        </div>
        <h2 className="text-2xl font-black leading-tight">{topic.title}</h2>
        <p className="mt-2 text-sm font-bold text-black/65">{topic.description}</p>
        <p className="mt-3 text-xs font-black text-black/45">작성자: {topic.authorName ?? '사망토론 운영진'}</p>
        </div>
      </section>

      <p className="rotate-[-1deg] border-4 border-black bg-warning p-3 text-center text-sm font-black text-black shadow-brutal">
        당신의 선택은 돌이킬 수 없습니다
      </p>

      <section className="grid gap-4">
        <VotePanel
          label={topic.optionA}
          choice="A"
          color="cyan"
          selected={userVote?.choice === 'A'}
          disabled={Boolean(userVote)}
          onVote={handleVote}
        />
        <VotePanel
          label={topic.optionB}
          choice="B"
          color="red"
          selected={userVote?.choice === 'B'}
          disabled={Boolean(userVote)}
          onVote={handleVote}
        />
      </section>

      {userVote && (
        <section className="rough-card ink-panel animate-rise space-y-5 p-4">
          <div>
            <h3 className="font-display text-3xl">개표 결과</h3>
            <p className="text-sm font-bold text-bone/60">
              당신은 {userVote.choice} 진영에 갇혔습니다.
            </p>
          </div>
          <ResultBar label={topic.optionA} value={totals.A} total={totalVotes} color="cyan" />
          <ResultBar label={topic.optionB} value={totals.B} total={totalVotes} color="red" />
        </section>
      )}

      <CommentBox comments={comments} userVote={userVote} onSubmit={handleCommentSubmit} />
    </div>
  );
}
