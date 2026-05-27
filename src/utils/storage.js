import { topics as baseTopics } from '../data/topics.js';

const STORAGE_KEYS = {
  votes: 'deathDebate:votes',
  comments: 'deathDebate:comments',
  user: 'deathDebate:user',
  customTopics: 'deathDebate:customTopics',
};

function readJson(key, fallback) {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
}

function writeJson(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

export function fetchUserVotes() {
  return readJson(STORAGE_KEYS.votes, {});
}

export function fetchCurrentUser() {
  return readJson(STORAGE_KEYS.user, null);
}

export function saveLocalUser({ nickname }) {
  const user = {
    id: `local-${nickname.trim().toLowerCase().replace(/\s+/g, '-') || 'guest'}`,
    nickname: nickname.trim(),
    provider: 'local-demo',
    createdAt: new Date().toISOString(),
  };
  writeJson(STORAGE_KEYS.user, user);
  return user;
}

export function signOutLocalUser() {
  localStorage.removeItem(STORAGE_KEYS.user);
}

export function fetchCustomTopics() {
  return readJson(STORAGE_KEYS.customTopics, []);
}

export function fetchTopics() {
  return [...baseTopics, ...fetchCustomTopics()];
}

export function saveCustomTopic(topicInput) {
  const currentUser = fetchCurrentUser();
  const customTopics = fetchCustomTopics();
  const topic = {
    id: `custom-${Date.now()}`,
    title: `${topicInput.optionA} VS ${topicInput.optionB}`,
    description: topicInput.description.trim(),
    category: topicInput.category,
    participants: 0,
    optionA: topicInput.optionA.trim(),
    optionB: topicInput.optionB.trim(),
    authorId: currentUser?.id ?? 'anonymous',
    authorName: currentUser?.nickname ?? '익명 판사',
    createdAt: new Date().toISOString(),
    isCustom: true,
  };
  writeJson(STORAGE_KEYS.customTopics, [topic, ...customTopics]);
  return topic;
}

export function fetchUserVote(topicId) {
  return fetchUserVotes()[topicId] ?? null;
}

export function saveUserVote(topicId, choice) {
  const votes = fetchUserVotes();
  const nextVote = {
    topicId,
    choice,
    votedAt: new Date().toISOString(),
  };
  writeJson(STORAGE_KEYS.votes, { ...votes, [topicId]: nextVote });
  return nextVote;
}

export function fetchVoteTotals(topic) {
  const votes = Object.values(fetchUserVotes());
  const userA = votes.filter((vote) => vote.topicId === topic.id && vote.choice === 'A').length;
  const userB = votes.filter((vote) => vote.topicId === topic.id && vote.choice === 'B').length;
  const seedA = Math.round(topic.participants * 0.52);
  const seedB = topic.participants - seedA;
  return { A: seedA + userA, B: seedB + userB };
}

export function fetchComments(topicId) {
  const commentsByTopic = readJson(STORAGE_KEYS.comments, {});
  return commentsByTopic[topicId] ?? [];
}

export function saveComment(topicId, comment) {
  const commentsByTopic = readJson(STORAGE_KEYS.comments, {});
  const nextComment = {
    id: crypto.randomUUID(),
    topicId,
    createdAt: new Date().toISOString(),
    ...comment,
  };
  writeJson(STORAGE_KEYS.comments, {
    ...commentsByTopic,
    [topicId]: [nextComment, ...(commentsByTopic[topicId] ?? [])],
  });
  return nextComment;
}
