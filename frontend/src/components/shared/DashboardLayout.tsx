import { useEffect, useState } from 'react';
import { NavLink, Outlet, useNavigate,useLocation } from 'react-router-dom';
import * as DropdownMenu from '@radix-ui/react-dropdown-menu';
import { ChevronDown, ChevronUp, Menu, X } from 'lucide-react';
import { Logo } from './Logo';
import { cn } from '../../lib/utils';
import { supabase } from '../../lib/supabase';
import { toast } from 'sonner';
import { SvgIcon } from '../ui/SvgIcon';
 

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
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeProjectId] = useState<string | null>(
    localStorage.getItem('activeProjectId')
  );
const location = useLocation();
const isInsideProject = location.pathname.includes('/project/') && location.pathname !== '/project';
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
        (typeof meta.jobTitle === 'string' && meta.jobTitle.trim()) ||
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
    if (isLoggingOut) return;
    setIsLoggingOut(true);

    await new Promise((resolve) => setTimeout(resolve, 1500));

    try {
      const { error } = await supabase.auth.signOut();
      if (error) {
        toast.error('Logout failed, please try again.');
      } else {
        navigate('/login');
      }
    } catch (err) {
      toast.error('Logout failed, please try again.');
    } finally {
      setIsLoggingOut(false);
    }
  };

  const navItemClass = ({ isActive }: { isActive: boolean }) =>
    cn(
      'flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors',
      isActive
        ? 'bg-white text-primary-active shadow-sm font-semibold'
        : 'text-text-secondary hover:bg-white/60 hover:text-primary-active',
      isCollapsed && 'justify-center px-2',
    );

  const subNavItems = [
    { to: '/project/epics', label: 'Epics', icon: '/Epics-icon.svg' },
    { to: '/project/tasks', label: 'Tasks', icon: '/Tasks-icon.svg' },
    { to: '/project/members', label: 'Members', icon: '/Members-icon.svg' },
    { to: '/project/details', label: 'Details', icon: '/Details-icon.svg' },
  ];

  return (
    <div className="flex h-screen w-full flex-col overflow-hidden bg-background-subtle">
      
      {/* 1. Mobile Header */}
      <header className="flex h-16 shrink-0 items-center justify-between border-b border-border-20 bg-white px-4 md:hidden">
        <button onClick={() => setIsMobileMenuOpen(true)} className="p-2">
          <Menu size={24} className="text-primary-active" />
        </button>
        <Logo size="md" />
        <div className="flex h-10 w-10 items-center justify-center rounded-md bg-primary-active text-sm font-bold text-white">
          {profile.initials}
        </div>
      </header>

      <div className="relative flex flex-1 overflow-hidden">
        
        {/* 2. Overlay */}
    {isMobileMenuOpen && (
  <div
    className="fixed inset-0 z-40 bg-black/50 md:hidden"
    onClick={() => setIsMobileMenuOpen(false)}
  />
)}

        {/* 3. Sidebar */}
  <aside
  className={cn(
    // الموبايل: fixed, full screen
    'fixed inset-0 z-50 flex h-full w-full flex-col bg-primary-surface transition-transform duration-300 ease-in-out will-change-transform',
    
    // الديسكتوب: static, العرض حسب الحالة
    'md:static md:inset-auto md:z-auto md:h-full md:translate-x-0 md:translate-y-0 md:border-none',
    
    // الحركة
    isMobileMenuOpen ? 'translate-y-0' : '-translate-y-full',
    
    // عرض الديسكتوب (المهم: خليها تظهر بس في الديسكتوب)
    isCollapsed ? 'md:w-[80px]' : 'md:w-64',
  )}
>
          {/* Mobile Close Button */}
          <div className="flex h-16 shrink-0 items-center justify-between px-5 md:hidden">
            <Logo size="md" />
            <button onClick={() => setIsMobileMenuOpen(false)}>
              <X size={24} className="text-primary-active" />
            </button>
          </div>

          {/* Desktop Logo */}
          <div
            className={cn(
              'hidden h-16 shrink-0 items-center px-5 md:flex',
              isCollapsed && 'justify-center px-0',
            )}
          >
            <Logo size="md" showText={!isCollapsed} />
          </div>

          {/* Navigation */}
          <nav className="flex-1 space-y-1.5 overflow-y-auto px-3 py-4">
            <NavLink 
              to="/project" 
              end 
              className={navItemClass}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              <SvgIcon src="/Projects-icon.svg" size={18} className="shrink-0" />
              {!isCollapsed && <span>Projects</span>}
            </NavLink>

            <NavLink 
              to="/statistics" 
              className={navItemClass}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              <SvgIcon src="/Statistics-icon.svg" size={18} className="shrink-0" />
              {!isCollapsed && <span>My Statistics</span>}
            </NavLink>

            <div className="my-4 border-t border-border-20" />

            {/* Active Project Accordion (Expanded) */}
            {!isCollapsed && (
              <div>
                <div className="rounded-xl bg-primary-subtle">
                  <button
                    type="button"
                    onClick={() => setIsProjectOpen((prev) => !prev)}
                    className="flex w-full items-center justify-between gap-2 rounded-lg px-2.5 py-2 text-left text-sm font-semibold text-primary-active transition-colors hover:bg-white/50"
                  >
                    <span className="flex min-w-0 items-center gap-2.5">
                      <SvgIcon src="/Active-project.svg" size={18} className="shrink-0" />
                      <span className="whitespace-nowrap">Active Project Name</span>
                    </span>
                    {isProjectOpen ? (
                      <ChevronUp size={16} className="shrink-0 text-text-secondary" />
                    ) : (
                      <ChevronDown size={16} className="shrink-0 text-text-secondary" />
                    )}
                  </button>

                  {isProjectOpen && (
                    <div className="mt-1 space-y-1 bg-white p-1.5">
                      {subNavItems.map(({ to, label, icon }) => (
                        <NavLink
                          key={to}
                          to={to}
                          onClick={() => setIsMobileMenuOpen(false)}
                          className={({ isActive }) =>
                            cn(
                              'flex w-full items-center gap-2.5 px-2.5 py-2 text-sm font-medium transition-colors',
                              isActive
                                ? 'bg-primary-surface font-semibold text-primary-active'
                                : 'text-primary-active/80 hover:bg-primary-surface hover:text-primary-active',
                            )
                          }
                        >
                          <SvgIcon src={icon} size={16} className="shrink-0" />
                          <span>{label}</span>
                        </NavLink>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Active Project Dropdown (Collapsed) */}
            {isCollapsed && (
              <div className="flex justify-center pt-3">
                <DropdownMenu.Root>
                  <DropdownMenu.Trigger asChild>
                    <button className="flex h-10 w-10 items-center justify-center rounded-lg bg-white text-primary-active shadow-sm hover:bg-primary-surface">
                      <SvgIcon src="/Active-project.svg" size={20} />
                    </button>
                  </DropdownMenu.Trigger>

               <DropdownMenu.Portal>
  <DropdownMenu.Content
    className="z-50 w-[220px] bg-[#E8F0FE] p-2 animate-in fade-in-80"
    side="right"
    align="start"
    sideOffset={12}
  >
    {/* المثلث الصغير اللي بيشاور على الأيقونة */}
    <DropdownMenu.Arrow className="fill-[#E8F0FE]" width={12} height={6} />

    {subNavItems.map(({ to, label, icon }) => (
      <DropdownMenu.Item key={to} asChild>
        <NavLink
          to={to}
          className="flex w-full items-center gap-3 rounded-md px-3 py-2.5 text-[15px] font-medium text-[#001848] outline-none hover:bg-white/50"
        >
          <SvgIcon src={icon} size={20} className="shrink-0 text-[#001848]" />
          <span>{label}</span>
        </NavLink>
      </DropdownMenu.Item>
    ))}
  </DropdownMenu.Content>
</DropdownMenu.Portal>
                </DropdownMenu.Root>
              </div>
            )}
          </nav>

          {/* Bottom Actions */}
          <div className="shrink-0 space-y-1 border-t border-border-20 px-3 py-3">
        <button
  type="button"
  onClick={() => {
    if (isMobileMenuOpen) {
      setIsMobileMenuOpen(false);
    } else {
      setIsCollapsed((prev) => !prev);
    }
  }}
  className={cn(
    'hidden w-full items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-primary-active transition-colors hover:bg-white/60 md:flex',
    isCollapsed && 'justify-center px-0',
  )}
>
  {isCollapsed ? (
    <SvgIcon src="/Collapse-icon.svg" size={18} className="shrink-0 rotate-180" />
  ) : (
    <>
      <SvgIcon src="/Collapse-icon.svg" size={18} className="shrink-0" />
      <span>Collapse</span>
    </>
  )}
</button>

            <button
              type="button"
              onClick={handleLogout}
              disabled={isLoggingOut}
              className={cn(
                'flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-error transition-colors hover:bg-error-light/40',
                isCollapsed && 'justify-center px-0',
                isLoggingOut && 'cursor-not-allowed opacity-50',
              )}
            >
              <SvgIcon src="/Logout-icon.svg" size={18} className="shrink-0" />
              {!isCollapsed && <span>{isLoggingOut ? 'Logging out...' : 'Logout'}</span>}
            </button>
          </div>
        </aside>

        {/* 4. Main Column */}
        <div className="flex min-w-0 min-h-0 flex-1 flex-col">
          <header className="hidden shrink-0 items-center justify-end border-b border-border-20 bg-white px-6 py-4 md:flex">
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

          <main className="min-h-0 min-w-0 flex-1 overflow-y-auto p-4 pb-24 md:p-6 md:pb-6">
            <Outlet />
          </main>
        </div>
      </div>

      {/* 5. Bottom Navigation (Mobile) */}
   {/* 5. Bottom Navigation (Mobile) */}
<nav className="flex w-full shrink-0 items-center justify-around border-t border-border-20 bg-primary-surface py-2 md:hidden">
  
  {/* زرار Projects (دايمًا موجود) */}
  <NavLink 
    to="/project" 
    end 
    className={({ isActive }) => cn('flex flex-col items-center gap-1 text-[10px] font-medium', isActive ? 'text-primary-active' : 'text-text-tertiary')}
  >
    <SvgIcon src="/Projects-icon.svg" size={20} />
    <span>Projects</span>
  </NavLink>

  {/* باقي اللينكات (تظهر بس لو إنت جوه مشروع معين) */}
  {isInsideProject && subNavItems.map(({ to, label, icon }) => (
    <NavLink 
      key={to} 
      to={to} 
      className={({ isActive }) => cn('flex flex-col items-center gap-1 text-[10px] font-medium', isActive ? 'text-primary-active' : 'text-text-tertiary')}
    >
      <SvgIcon src={icon} size={20} />
      <span>{label}</span>
    </NavLink>
  ))}
</nav>
    </div>
  );
}