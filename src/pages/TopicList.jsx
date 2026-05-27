import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import TopicCard from '../components/TopicCard.jsx';
import { categories } from '../data/topics.js';
import { fetchCurrentUser, fetchTopics, saveCustomTopic } from '../utils/storage.js';

export default function TopicList() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('전체');
  const [topics, setTopics] = useState(() => fetchTopics());
  const [form, setForm] = useState({ optionA: '', optionB: '', description: '', category: '병맛' });
  const currentUser = fetchCurrentUser();

  const filteredTopics = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return topics.filter((topic) => {
      const matchesCategory = category === '전체' || topic.category === category;
      const matchesQuery =
        !normalizedQuery ||
        `${topic.title} ${topic.description} ${topic.category}`.toLowerCase().includes(normalizedQuery);
      return matchesCategory && matchesQuery;
    });
  }, [category, query]);

  function handleSubmit(event) {
    event.preventDefault();
    if (!form.optionA.trim() || !form.optionB.trim() || !form.description.trim()) return;
    const topic = saveCustomTopic(form);
    setTopics(fetchTopics());
    setForm({ optionA: '', optionB: '', description: '', category: '병맛' });
    setQuery(topic.optionA);
  }

  return (
    <div className="space-y-5">
      <section className="rough-card rotate-[-1deg] overflow-hidden bg-redShock text-white">
        <div className="bg-[linear-gradient(135deg,rgba(255,255,255,.18),transparent_44%)] p-4">
          <p className="mb-2 inline-block border-2 border-black bg-void px-2 py-1 text-[11px] font-black text-cyanShock">
            TOPIC GATE
          </p>
          <h2 className="font-display text-4xl leading-none">토론장 입장</h2>
          <p className="mt-2 text-sm font-black">검색하고, 고르고, 후회하세요.</p>
        </div>
      </section>

      <div className="ink-panel space-y-3 p-3">
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="주제 검색"
          className="min-h-13 w-full border-4 border-black bg-bone px-4 py-3 text-base font-black text-black shadow-[4px_4px_0_#000] outline-none transition placeholder:text-black/45 focus:shadow-[4px_4px_0_#ff3157]"
        />
        <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-2">
          {categories.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setCategory(item)}
              className={[
                'min-h-11 shrink-0 border-4 border-black px-4 text-sm font-black shadow-[3px_3px_0_#000] transition active:scale-95',
                category === item ? 'bg-cyanShock text-black' : 'bg-bone/10 text-bone',
              ].join(' ')}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      <section className="rough-card bg-bone p-4 text-black">
        <div className="mb-3 flex items-start justify-between gap-3">
          <div>
            <p className="text-xs font-black text-black/50">USER TOPIC</p>
            <h3 className="text-xl font-black">토론 주제 쓰기</h3>
          </div>
          <span className="border-2 border-black bg-warning px-2 py-1 text-xs font-black">
            {currentUser ? currentUser.nickname : '로그인 필요'}
          </span>
        </div>
        {currentUser ? (
          <form onSubmit={handleSubmit} className="space-y-3">
            <div className="grid grid-cols-2 gap-2">
              <input
                value={form.optionA}
                onChange={(event) => setForm((current) => ({ ...current, optionA: event.target.value }))}
                placeholder="선택지 A"
                className="min-h-12 border-4 border-black bg-white px-3 font-black outline-none"
              />
              <input
                value={form.optionB}
                onChange={(event) => setForm((current) => ({ ...current, optionB: event.target.value }))}
                placeholder="선택지 B"
                className="min-h-12 border-4 border-black bg-white px-3 font-black outline-none"
              />
            </div>
            <textarea
              value={form.description}
              onChange={(event) => setForm((current) => ({ ...current, description: event.target.value }))}
              placeholder="왜 이 선택이 지옥인지 한 줄 설명"
              className="min-h-20 w-full resize-none border-4 border-black bg-white px-3 py-2 font-black outline-none"
            />
            <div className="flex gap-2">
              <select
                value={form.category}
                onChange={(event) => setForm((current) => ({ ...current, category: event.target.value }))}
                className="min-h-12 flex-1 border-4 border-black bg-white px-2 font-black outline-none"
              >
                {categories.filter((item) => item !== '전체').map((item) => (
                  <option key={item} value={item}>{item}</option>
                ))}
              </select>
              <button type="submit" className="min-h-12 border-4 border-black bg-redShock px-4 font-black text-white shadow-[4px_4px_0_#000]">
                등록
              </button>
            </div>
          </form>
        ) : (
          <Link to="/account" className="block min-h-12 border-4 border-black bg-cyanShock px-4 py-3 text-center font-black text-black shadow-[4px_4px_0_#000]">
            닉네임 만들고 주제 쓰기
          </Link>
        )}
      </section>

      <div className="space-y-4">
        {filteredTopics.map((topic, index) => (
          <TopicCard key={topic.id} topic={topic} skew={index % 2 ? 'rotate-1' : '-rotate-1'} />
        ))}
        {filteredTopics.length === 0 && (
          <p className="border-4 border-dashed border-bone/25 p-6 text-center font-black text-bone/55">
            해당하는 지옥문이 없습니다.
          </p>
        )}
      </div>
    </div>
  );
}
