import { useState } from 'react';
import { fetchCurrentUser } from '../utils/storage.js';

export default function CommentBox({ comments, userVote, onSubmit }) {
  const currentUser = fetchCurrentUser();
  const [nickname, setNickname] = useState(currentUser?.nickname ?? '');
  const [message, setMessage] = useState('');

  function handleSubmit(event) {
    event.preventDefault();
    if (!userVote || !nickname.trim() || !message.trim()) return;
    onSubmit({
      nickname: nickname.trim(),
      message: message.trim(),
      choice: userVote.choice,
    });
    setMessage('');
  }

  return (
    <section className="mt-7 space-y-4">
      <div className="flex items-end justify-between gap-3">
        <h2 className="font-display text-3xl">댓글 난장판</h2>
        <span className="border-2 border-bone/25 px-2 py-1 text-xs font-black text-bone/60">{comments.length}개</span>
      </div>
      <div className="-mt-2">
        <p className="text-sm font-bold text-bone/60">진영을 고른 사람만 발언권이 있습니다.</p>
      </div>

      <form onSubmit={handleSubmit} className="rough-card space-y-3 bg-bone p-3 text-black">
        <input
          value={nickname}
          onChange={(event) => setNickname(event.target.value)}
          placeholder="닉네임"
          className="min-h-12 w-full border-4 border-black bg-white px-3 font-bold outline-none transition focus:shadow-[0_0_0_4px_#00f5d4]"
        />
        <textarea
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          placeholder={userVote ? '분노와 논리를 70:30으로 섞어 작성' : '먼저 선택지를 골라야 합니다'}
          disabled={!userVote}
          className="min-h-24 w-full resize-none border-4 border-black bg-white px-3 py-2 font-bold outline-none transition focus:shadow-[0_0_0_4px_#ff3157] disabled:bg-black/15"
        />
        <button
          type="submit"
          disabled={!userVote}
          className="min-h-12 w-full border-4 border-black bg-void px-4 font-black text-bone shadow-[4px_4px_0_#ff3157] transition hover:animate-wiggle disabled:opacity-40"
        >
          발언 투척
        </button>
      </form>

      <div className="space-y-4">
        {comments.length === 0 ? (
          <p className="border-2 border-dashed border-bone/25 p-4 text-center text-sm font-bold text-bone/50">
            아직 조용합니다. 첫 번째 소란을 남겨보세요.
          </p>
        ) : (
          comments.map((comment) => {
            const isA = comment.choice === 'A';
            return (
              <article
                key={comment.id}
                className={`speech-tail relative border-4 border-black p-3 text-black shadow-brutal ${
                  isA ? 'bg-cyanShock' : 'bg-redShock text-white'
                }`}
              >
                <div className="mb-2 flex items-center justify-between gap-2 text-xs font-black">
                  <span>{comment.nickname}</span>
                  <span>{comment.choice} 진영</span>
                </div>
                <p className="break-words text-sm font-bold leading-relaxed">{comment.message}</p>
              </article>
            );
          })
        )}
      </div>
    </section>
  );
}
