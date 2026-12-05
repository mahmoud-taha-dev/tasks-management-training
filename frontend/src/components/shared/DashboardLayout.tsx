import { useEffect, useState } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import {
  BarChart3,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Folder,
  GitFork,
  Info,
  ListChecks,
  LogOut,
  Users,
} from 'lucide-react';
import { Logo } from './Logo';
import { cn } from '../../lib/utils';
import { supabase } from '../../lib/supabase';

interface UserProfile {
  name: string;
  role: string;
  initials: string;
}

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'U';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export function DashboardLayout() {
  const navigate = useNavigate();
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isProjectOpen, setIsProjectOpen] = useState(true);
  const [profile, setProfile] = useState<UserProfile>({
    name: 'User',
    role: 'Member',
    initials: 'U',
  });

  useEffect(() => {
    let mounted = true;
    supabase.auth.getUser().then(({ data: { user } }) => {
      if (!mounted || !user) return;
      const meta = user.user_metadata ?? {};
      const name =
        (typeof meta.name === 'string' && meta.name.trim()) ||
        user.email?.split('@')[0] ||
        'User';
      const role =
        (typeof meta.department === 'string' && meta.department.trim()) ||
        'Member';
      setProfile({
        name,
        role,
        initials: getInitials(name),
      });
    });
    return () => {
      mounted = false;
    };
  }, []);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate('/login');
  };

  const navItemClass = ({ isActive }: { isActive: boolean }) =>
    cn(
      'flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors',
      isActive
        ? 'bg-white text-primary-active shadow-sm font-semibold'
        : 'text-text-secondary hover:bg-white/60 hover:text-primary-active',
      isCollapsed && 'justify-center px-2',
    );

  const subNavItems = [
    { to: '/project/epics', label: 'Epics', icon: GitFork },
    { to: '/project/tasks', label: 'Tasks', icon: ListChecks },
    { to: '/project/members', label: 'Members', icon: Users },
    { to: '/project/details', label: 'Details', icon: Info },
  ];

  return (
    <div className="flex h-screen w-full overflow-hidden bg-background-subtle">
      {/* Left Sidebar */}
      <aside
        className={cn(
          'flex h-full shrink-0 flex-col border-r border-border-20 bg-primary-surface transition-all duration-200',
          isCollapsed ? 'w-[72px]' : 'w-64',
        )}
      >
        {/* Brand Logo */}
        <div
          className={cn(
            'flex h-16 shrink-0 items-center px-5',
            isCollapsed && 'justify-center px-0',
          )}
        >
          <Logo size="md" showText={!isCollapsed} />
        </div>

        {/* Navigation */}
        <nav className="flex-1 space-y-1.5 overflow-y-auto px-3 py-4">
          <NavLink to="/project" end className={navItemClass}>
            <Folder size={18} className="shrink-0" />
            {!isCollapsed && <span>Projects</span>}
          </NavLink>

          <NavLink to="/statistics" className={navItemClass}>
            <BarChart3 size={18} className="shrink-0" />
            {!isCollapsed && <span>My Statistics</span>}
          </NavLink>

          {/* Active Project Accordion */}
          {!isCollapsed && (
            <div className="pt-3">
              <div className="rounded-xl bg-primary-subtle p-1.5">
                <button
                  type="button"
                  onClick={() => setIsProjectOpen((prev) => !prev)}
                  className="flex w-full items-center justify-between gap-2 rounded-lg px-2.5 py-2 text-left text-sm font-semibold text-primary-active transition-colors hover:bg-white/50"
                >
                  <span className="flex min-w-0 items-center gap-2.5">
                    <Folder size={18} className="shrink-0" />
                    <span className="truncate">Active Project Name</span>
                  </span>
                  {isProjectOpen ? (
                    <ChevronUp
                      size={16}
                      className="shrink-0 text-text-secondary"
                    />
                  ) : (
                    <ChevronDown
                      size={16}
                      className="shrink-0 text-text-secondary"
                    />
                  )}
                </button>

                {isProjectOpen && (
                  <div className="mt-1 space-y-1 rounded-lg bg-white p-1.5 shadow-sm">
                    {subNavItems.map(({ to, label, icon: Icon }) => (
                      <NavLink
                        key={to}
                        to={to}
                        className={({ isActive }) =>
                          cn(
                            'flex items-center gap-2.5 rounded-md px-2.5 py-2 text-sm font-medium transition-colors',
                            isActive
                              ? 'bg-primary-surface font-semibold text-primary-active'
                              : 'text-primary-active/80 hover:bg-primary-surface/60 hover:text-primary-active',
                          )
                        }
                      >
                        <Icon size={16} className="shrink-0" />
                        <span>{label}</span>
                      </NavLink>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}
        </nav>

        {/* Bottom Actions */}
        <div className="shrink-0 space-y-1 border-t border-border-20 px-3 py-3">
          <button
            type="button"
            onClick={() => setIsCollapsed((prev) => !prev)}
            className={cn(
              'flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-primary-active transition-colors hover:bg-white/60',
              isCollapsed && 'justify-center px-2',
            )}
            aria-label={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            {isCollapsed ? (
              <ChevronRight size={18} className="shrink-0" />
            ) : (
              <>
                <ChevronLeft size={18} className="shrink-0" />
                <span>Collapse</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handleLogout}
            className={cn(
              'flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-error transition-colors hover:bg-error-light/40',
              isCollapsed && 'justify-center px-2',
            )}
          >
            <LogOut size={18} className="shrink-0" />
            {!isCollapsed && <span>Logout</span>}
          </button>
        </div>
      </aside>

      {/* Main Column */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Top User Header */}
        <header className="flex h-16 shrink-0 items-center justify-end border-b border-border-20 bg-white px-6">
          <div className="flex items-center gap-3">
            <div className="text-right">
              <p className="text-sm leading-4 font-bold text-primary-active">
                {profile.name}
              </p>
              <p className="mt-0.5 text-[11px] leading-4 font-medium text-text-tertiary">
                {profile.role}
              </p>
            </div>
            <div className="flex h-10 w-10 items-center justify-center rounded-md bg-primary-active text-sm font-bold text-white">
              {profile.initials}
            </div>
          </div>
        </header>

  
        <main className="flex-1 overflow-y-auto p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
