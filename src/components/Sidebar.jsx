import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  Map,
  CalendarDays,
  RefreshCw,
  HelpCircle,
  Gauge,
  Code2,
  Timer,
  Video
} from 'lucide-react';

const NAV_ITEMS = [
  { path: '/', label: 'Dashboard', icon: LayoutDashboard },
  { path: '/roadmap', label: '16-Topic Roadmap', icon: Map },
  { path: '/planner', label: 'Study Planner', icon: CalendarDays },
  { path: '/mock', label: 'Timed Assessment', icon: Timer },
  { path: '/revision', label: 'Revise Today', icon: RefreshCw },
  { path: '/pattern-helper', label: 'Pattern Finder', icon: HelpCircle },
  { path: '/complexity-guide', label: 'Constraint Guide', icon: Gauge },
  { path: '/templates', label: 'Code Cheat Sheets', icon: Code2 },
  { path: '/resources', label: 'Top DSA Channels', icon: Video }
];

export const Sidebar = ({ dueCount = 0 }) => {
  return (
    <aside className="hidden lg:flex flex-col w-64 border-r-2 border-black dark:border-zinc-700 bg-[#FAF6EE] dark:bg-[#18181B] p-4 min-h-[calc(100vh-4rem)]">
      <div className="space-y-1.5">
        <div className="px-3 py-1.5 text-[10px] font-black uppercase tracking-wider text-slate-500 dark:text-zinc-400">
          Preparation Modules
        </div>
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isRevision = item.path === '/revision';

          return (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/'}
              className={({ isActive }) =>
                `flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-black transition-all ${
                  isActive
                    ? 'bg-[#FFDE59] text-black border-2 border-black shadow-[0_3px_0_0_#18181B] dark:shadow-[0_3px_0_0_#fff] translate-y-[-1px]'
                    : 'text-slate-800 dark:text-zinc-300 border-2 border-transparent hover:border-black dark:hover:border-zinc-500 hover:bg-white dark:hover:bg-zinc-800 hover:shadow-[0_2px_0_0_#18181B] dark:hover:shadow-[0_2px_0_0_#fff] hover:translate-y-[-1px]'
                }`
              }
            >
              <div className="flex items-center gap-3">
                <Icon className="w-4 h-4" strokeWidth={2.5} />
                <span>{item.label}</span>
              </div>
              {isRevision && dueCount > 0 && (
                <span className="px-2 py-0.5 rounded-full text-[10px] font-black bg-[#FF70A6] text-black border-2 border-black">
                  {dueCount}
                </span>
              )}
            </NavLink>
          );
        })}
      </div>

      {/* Subtle Sidebar Creator Attribution (Bottom-Left) */}
      <a
        href="https://github.com/Arymalakhera/dsa-strategy-hub"
        target="_blank"
        rel="noopener noreferrer"
        className="mt-auto px-4 py-3 bg-white/80 dark:bg-[#1C1D22] border border-black/20 dark:border-zinc-700/80 hover:border-black dark:hover:border-zinc-500 rounded-2xl flex items-center justify-between gap-2 text-xs font-medium text-slate-700 dark:text-zinc-400 hover:text-black dark:hover:text-white transition-all"
        title="View Aryma Lakhera on GitHub"
      >
        <span>Crafted by Aryma Lakhera</span>
        <svg
          viewBox="0 0 24 24"
          className="w-4 h-4 fill-current shrink-0"
          aria-hidden="true"
        >
          <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
        </svg>
      </a>
    </aside>
  );
};
