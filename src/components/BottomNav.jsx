import { NavLink } from 'react-router-dom';

const navItems = [
  { to: '/', label: '홈', icon: '⌂' },
  { to: '/topics', label: '토론장', icon: '⚔' },
  { to: '/my-votes', label: '내 선택', icon: '✓' },
  { to: '/account', label: '계정', icon: '◎' },
];

export default function BottomNav() {
  return (
    <nav className="nav-safe fixed inset-x-0 bottom-0 z-40 mx-auto max-w-[480px] border-t-4 border-black bg-void/92 px-3 pt-2 shadow-[0_-18px_40px_rgba(0,0,0,.45)] backdrop-blur-xl">
      <div className="grid grid-cols-4 gap-2">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to === '/'}
            className={({ isActive }) =>
              [
                'min-h-14 border-2 border-black px-1 py-2 text-center text-[11px] font-black transition active:scale-95',
                isActive ? 'bg-cyanShock text-black shadow-[4px_4px_0_#ff3157]' : 'bg-bone/10 text-bone/80 shadow-[2px_2px_0_#000]',
              ].join(' ')
            }
          >
            <span className="block text-lg leading-5">{item.icon}</span>
            {item.label}
          </NavLink>
        ))}
      </div>
    </nav>
  );
}
