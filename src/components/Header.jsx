import { Link } from 'react-router-dom';

export default function Header() {
  return (
    <header className="sticky top-0 z-30 border-b-4 border-black bg-void/88 px-4 pb-3 pt-[calc(12px+env(safe-area-inset-top))] shadow-[0_10px_30px_rgba(0,0,0,.35)] backdrop-blur-xl">
      <Link to="/" className="flex items-center justify-between">
        <div>
          <p className="text-[10px] font-black uppercase tracking-[.28em] text-cyanShock">Death Debate</p>
          <h1 className="font-display text-3xl leading-none text-bone [text-shadow:3px_3px_0_#000]">사망토론</h1>
        </div>
        <div className="relative grid h-12 w-12 place-items-center rotate-3 border-4 border-black bg-warning text-xl font-black text-black shadow-brutal">
          <span className="absolute -right-1 -top-1 h-3 w-3 border-2 border-black bg-redShock" />
          <span>VS</span>
        </div>
      </Link>
    </header>
  );
}
