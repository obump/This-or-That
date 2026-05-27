import { Outlet } from 'react-router-dom';
import BottomNav from './BottomNav.jsx';
import Header from './Header.jsx';

export default function Layout() {
  return (
    <div className="min-h-screen bg-void text-bone">
      <div className="mx-auto min-h-screen w-full max-w-[480px] overflow-hidden border-x border-white/10 bg-[linear-gradient(180deg,#14171d_0%,#08090c_58%,#101216_100%)] shadow-[0_0_80px_rgba(0,0,0,.7)]">
        <Header />
        <main className="safe-bottom px-4 pb-8 pt-3">
          <Outlet />
        </main>
        <BottomNav />
      </div>
    </div>
  );
}
