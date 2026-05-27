import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  fetchCurrentUser,
  fetchCustomTopics,
  saveLocalUser,
  signOutLocalUser,
} from '../utils/storage.js';

export default function Account() {
  const [user, setUser] = useState(() => fetchCurrentUser());
  const [nickname, setNickname] = useState(user?.nickname ?? '');
  const [installPrompt, setInstallPrompt] = useState(null);
  const customTopics = fetchCustomTopics();
  const myTopics = user ? customTopics.filter((topic) => topic.authorId === user.id) : [];

  useEffect(() => {
    function handleBeforeInstallPrompt(event) {
      event.preventDefault();
      setInstallPrompt(event);
    }

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    return () => window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
  }, []);

  function handleLogin(event) {
    event.preventDefault();
    if (!nickname.trim()) return;
    setUser(saveLocalUser({ nickname }));
  }

  function handleSignOut() {
    signOutLocalUser();
    setUser(null);
    setNickname('');
  }

  async function handleInstall() {
    if (!installPrompt) return;
    installPrompt.prompt();
    await installPrompt.userChoice;
    setInstallPrompt(null);
  }

  return (
    <div className="space-y-5">
      <section className="rough-card overflow-hidden bg-warning text-black">
        <div className="bg-[linear-gradient(135deg,rgba(255,255,255,.35),transparent_46%)] p-4">
          <p className="mb-2 inline-block border-2 border-black bg-void px-2 py-1 text-[11px] font-black text-cyanShock">
            ACCOUNT
          </p>
          <h2 className="font-display text-4xl leading-none">계정과 설치</h2>
          <p className="mt-2 text-sm font-black">지금은 로컬 로그인, 나중에는 Firebase/Supabase 인증으로 교체합니다.</p>
        </div>
      </section>

      <section className="rough-card bg-bone p-4 text-black">
        <h3 className="text-xl font-black">닉네임 로그인</h3>
        {user ? (
          <div className="mt-3 space-y-3">
            <div className="border-4 border-black bg-white p-3">
              <p className="text-xs font-black text-black/45">현재 접속자</p>
              <p className="text-2xl font-black">{user.nickname}</p>
            </div>
            <button
              type="button"
              onClick={handleSignOut}
              className="min-h-12 w-full border-4 border-black bg-void px-4 font-black text-bone shadow-[4px_4px_0_#ff3157]"
            >
              로그아웃
            </button>
          </div>
        ) : (
          <form onSubmit={handleLogin} className="mt-3 flex gap-2">
            <input
              value={nickname}
              onChange={(event) => setNickname(event.target.value)}
              placeholder="닉네임 입력"
              className="min-h-12 min-w-0 flex-1 border-4 border-black bg-white px-3 font-black outline-none"
            />
            <button type="submit" className="min-h-12 border-4 border-black bg-cyanShock px-4 font-black shadow-[4px_4px_0_#000]">
              입장
            </button>
          </form>
        )}
      </section>

      <section className="ink-panel space-y-3 p-4">
        <div className="flex items-center justify-between gap-3">
          <h3 className="font-display text-3xl">앱 설치</h3>
          <span className="border-2 border-bone/20 px-2 py-1 text-xs font-black text-bone/65">PWA READY</span>
        </div>
        <button
          type="button"
          onClick={handleInstall}
          disabled={!installPrompt}
          className="min-h-12 w-full border-4 border-black bg-cyanShock px-4 font-black text-black shadow-[4px_4px_0_#ff3157] disabled:bg-bone/20 disabled:text-bone/45"
        >
          Android에서 홈 화면에 설치
        </button>
        <div className="grid gap-3 text-sm font-bold leading-relaxed text-bone/75">
          <p className="border-l-4 border-cyanShock pl-3">
            Android: Chrome에서 설치 버튼이 뜨면 바로 앱처럼 추가할 수 있습니다. 이후 Capacitor로 APK/AAB 패키징이 가능합니다.
          </p>
          <p className="border-l-4 border-redShock pl-3">
            iPhone: Safari 공유 버튼에서 “홈 화면에 추가”를 누르면 설치형 웹앱처럼 사용할 수 있습니다. App Store 배포는 Capacitor iOS 빌드와 Apple 개발자 계정이 필요합니다.
          </p>
        </div>
      </section>

      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="font-display text-3xl">내가 쓴 주제</h3>
          <Link to="/topics" className="text-sm font-black text-cyanShock">작성하기</Link>
        </div>
        {myTopics.length === 0 ? (
          <p className="border-4 border-dashed border-bone/25 p-5 text-center text-sm font-black text-bone/55">
            아직 직접 쓴 주제가 없습니다.
          </p>
        ) : (
          myTopics.map((topic) => (
            <Link key={topic.id} to={`/debate/${topic.id}`} className="rough-card block bg-bone p-4 text-black">
              <p className="mb-2 text-xs font-black text-black/45">{topic.category}</p>
              <h4 className="text-lg font-black leading-tight">{topic.title}</h4>
            </Link>
          ))
        )}
      </section>
    </div>
  );
}
