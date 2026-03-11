'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter, usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  Mail,
  FileText,
  Briefcase,
  FolderKanban,
  Newspaper,
  Building2,
  Users,
  Settings,
  LogOut,
  Menu,
  X,
  Home,
  ChevronRight,
  ChevronDown,
  Bell,
  User,
} from 'lucide-react';
import { getToken, clearToken } from '@/lib/auth-client';

type UserInfo = { fullName?: string; email?: string };

const NAV_GROUPS = [
  { label: 'Contenido', icon: FileText, items: [
    { href: '/dashboard/admin/servicios', label: 'Servicios', icon: Briefcase },
    { href: '/dashboard/admin/proyectos', label: 'Proyectos', icon: FolderKanban },
    { href: '/dashboard/admin/blog', label: 'Blog', icon: Newspaper },
    { href: '/dashboard/admin/faq', label: 'FAQ', icon: FileText },
    { href: '/dashboard/admin/clientes', label: 'Clientes / Logos', icon: Building2 },
    { href: '/dashboard/admin/oficinas', label: 'Oficinas', icon: Building2 },
  ]},
  { label: 'Gestión', icon: Mail, items: [
    { href: '/dashboard/admin/contactos', label: 'Contactos', icon: Mail },
    { href: '/dashboard/admin/solicitudes', label: 'Solicitudes', icon: FileText },
  ]},
  { label: 'Sistema', icon: Settings, items: [
    { href: '/dashboard/admin/usuarios', label: 'Usuarios', icon: Users },
    { href: '/dashboard/admin/configuracion', label: 'Configuración', icon: Settings },
  ]},
];

function getCurrentPageLabel(pathname: string): string {
  if (pathname === '/dashboard/admin') return 'Dashboard';
  for (const g of NAV_GROUPS) {
    const found = g.items.find((i) => i.href === pathname);
    if (found) return found.label;
  }
  return 'Panel';
}

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const [mounted, setMounted] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [user, setUser] = useState<UserInfo | null>(null);
  const [notifications, setNotifications] = useState({ contactsNew: 0, requestsPending: 0 });
  const [notifOpen, setNotifOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [groupsOpen, setGroupsOpen] = useState<Record<string, boolean>>({ Contenido: true, Gestión: true, Sistema: false });

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    const token = getToken();
    if (!token) {
      router.replace('/login');
      return;
    }
    Promise.all([
      fetch('/api/auth/me', { headers: { Authorization: `Bearer ${token}` } }),
      fetch('/api/admin/stats', { headers: { Authorization: `Bearer ${token}` } }),
    ]).then(([meRes, statsRes]) => {
      if (!meRes.ok) {
        router.replace('/login');
        return;
      }
      meRes.json().then((u: { role?: string; fullName?: string; email?: string }) => {
        if (u.role !== 'administracion') router.replace('/login');
        else setUser({ fullName: u.fullName, email: u.email });
      });
      if (statsRes.ok) {
        statsRes.json().then((d: { contactsNew?: number; requestsPending?: number }) => {
          setNotifications({
            contactsNew: d.contactsNew ?? 0,
            requestsPending: d.requestsPending ?? 0,
          });
        });
      }
    }).catch(() => router.replace('/login'));
  }, [mounted, router]);

  function handleLogout() {
    clearToken();
    router.replace('/login');
  }

  function toggleGroup(key: string) {
    setGroupsOpen((prev) => ({ ...prev, [key]: !prev[key] }));
  }

  if (!mounted) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-steel-100">
        <div className="text-center">
          <div className="mx-auto mb-4 h-12 w-12 animate-spin rounded-full border-4 border-accent border-t-transparent" />
          <p className="text-steel-600">Cargando panel...</p>
        </div>
      </div>
    );
  }

  const currentPage = getCurrentPageLabel(pathname);
  const totalNotif = notifications.contactsNew + notifications.requestsPending;

  return (
    <div className="min-h-screen bg-steel-100">
      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-64 transform bg-primary-dark shadow-xl transition-transform duration-300 ease-in-out lg:translate-x-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* User block */}
        <div className="border-b border-primary-light px-4 py-5">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-accent text-lg font-bold text-white">
              {(user?.fullName ?? 'A').charAt(0).toUpperCase()}
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium text-white">
                Bienvenido, {user?.fullName || 'Administrador'}
              </p>
              <p className="text-xs text-steel-400">Administración</p>
            </div>
          </div>
        </div>

        {/* Logo / Dashboard link */}
        <div className="border-b border-primary-light px-4 py-3">
          <Link
            href="/dashboard/admin"
            onClick={() => setSidebarOpen(false)}
            className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all ${
              pathname === '/dashboard/admin'
                ? 'bg-accent text-white shadow-lg shadow-accent/20'
                : 'text-steel-400 hover:bg-primary-light hover:text-white'
            }`}
          >
            <LayoutDashboard className="h-5 w-5" />
            Dashboard
          </Link>
        </div>

        {/* Navigation groups */}
        <nav className="flex flex-col gap-1 overflow-y-auto p-4" style={{ maxHeight: 'calc(100vh - 220px)' }}>
          {NAV_GROUPS.map((group) => {
            const isOpen = groupsOpen[group.label] ?? false;
            const GroupIcon = group.icon;
            return (
              <div key={group.label} className="rounded-lg border border-primary-light/50 bg-primary/20">
                <button
                  type="button"
                  onClick={() => toggleGroup(group.label)}
                  className="flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-left text-sm font-medium text-steel-300 transition hover:bg-primary-light hover:text-white"
                >
                  <span className="flex items-center gap-3">
                    <GroupIcon className="h-5 w-5" />
                    {group.label}
                  </span>
                  <ChevronDown className={`h-4 w-4 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                </button>
                {isOpen && (
                  <div className="border-t border-primary-light/50 px-2 pb-2 pt-1">
                    {group.items.map((item) => {
                      const isActive = pathname === item.href;
                      const Icon = item.icon;
                      return (
                        <Link
                          key={item.href}
                          href={item.href}
                          onClick={() => setSidebarOpen(false)}
                          className={`mt-1 flex items-center gap-3 rounded-md px-3 py-2 text-sm transition-all ${
                            isActive
                              ? 'bg-accent text-white'
                              : 'text-steel-400 hover:bg-primary-light hover:text-white'
                          }`}
                        >
                          <Icon className="h-4 w-4" />
                          {item.label}
                        </Link>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        {/* Footer */}
        <div className="absolute bottom-0 left-0 right-0 border-t border-primary-light bg-primary-dark p-4">
          <Link
            href="/"
            className="mb-2 flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-steel-400 transition-all hover:bg-primary-light hover:text-white"
            onClick={() => setSidebarOpen(false)}
          >
            <Home className="h-5 w-5" />
            Ver sitio web
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-red-400 transition-all hover:bg-red-500/10 hover:text-red-300"
          >
            <LogOut className="h-5 w-5" />
            Cerrar sesión
          </button>
        </div>

        <button
          type="button"
          onClick={() => setSidebarOpen(false)}
          className="absolute right-2 top-4 rounded p-1 text-steel-400 hover:bg-primary-light hover:text-white lg:hidden"
          aria-label="Cerrar menú"
        >
          <X className="h-5 w-5" />
        </button>
      </aside>

      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
          onClick={() => setSidebarOpen(false)}
          aria-hidden
        />
      )}

      {/* Main */}
      <div className="lg:pl-64">
        <header className="sticky top-0 z-30 border-b border-steel-200 bg-white shadow-sm">
          <div className="flex h-16 items-center justify-between px-4 sm:px-6">
            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={() => setSidebarOpen(true)}
                className="rounded-lg p-2 text-steel-600 hover:bg-steel-100 lg:hidden"
                aria-label="Menú"
              >
                <Menu className="h-5 w-5" />
              </button>
              <div className="flex items-center gap-2 text-sm text-steel-500">
                <Link href="/dashboard/admin" className="hover:text-accent">
                  Dashboard
                </Link>
                {pathname !== '/dashboard/admin' && (
                  <>
                    <ChevronRight className="h-4 w-4" />
                    <span className="font-medium text-primary">{currentPage}</span>
                  </>
                )}
              </div>
            </div>

            <div className="flex items-center gap-2 sm:gap-4">
              {/* Notifications */}
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setNotifOpen(!notifOpen)}
                  className="relative rounded-lg p-2 text-steel-600 hover:bg-steel-100"
                  aria-label="Notificaciones"
                >
                  <Bell className="h-5 w-5" />
                  {totalNotif > 0 && (
                    <span className="absolute -right-0.5 -top-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-xs font-bold text-white">
                      {totalNotif > 99 ? '99+' : totalNotif}
                    </span>
                  )}
                </button>
                {notifOpen && (
                  <>
                    <div className="fixed inset-0 z-10" onClick={() => setNotifOpen(false)} aria-hidden />
                    <div className="absolute right-0 top-full z-20 mt-1 w-72 rounded-xl border border-steel-200 bg-white py-2 shadow-lg">
                      <p className="px-4 py-2 text-xs font-semibold uppercase text-steel-500">Acciones pendientes</p>
                      <Link
                        href="/dashboard/admin/contactos"
                        onClick={() => setNotifOpen(false)}
                        className="flex items-center justify-between px-4 py-2.5 text-sm hover:bg-steel-50"
                      >
                        <span className="text-primary">Contactos nuevos</span>
                        {notifications.contactsNew > 0 && (
                          <span className="rounded-full bg-blue-100 px-2 py-0.5 text-xs font-medium text-blue-800">
                            {notifications.contactsNew}
                          </span>
                        )}
                      </Link>
                      <Link
                        href="/dashboard/admin/solicitudes"
                        onClick={() => setNotifOpen(false)}
                        className="flex items-center justify-between px-4 py-2.5 text-sm hover:bg-steel-50"
                      >
                        <span className="text-primary">Solicitudes pendientes</span>
                        {notifications.requestsPending > 0 && (
                          <span className="rounded-full bg-amber-100 px-2 py-0.5 text-xs font-medium text-amber-800">
                            {notifications.requestsPending}
                          </span>
                        )}
                      </Link>
                    </div>
                  </>
                )}
              </div>

              {/* User menu */}
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setUserMenuOpen(!userMenuOpen)}
                  className="flex items-center gap-2 rounded-lg px-2 py-1.5 hover:bg-steel-100 sm:gap-3"
                  aria-expanded={userMenuOpen}
                >
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-accent text-sm font-bold text-white">
                    {(user?.fullName ?? 'A').charAt(0).toUpperCase()}
                  </div>
                  <span className="hidden text-sm font-medium text-steel-700 sm:inline">
                    {user?.fullName || 'Administrador'}
                  </span>
                  <ChevronDown className={`h-4 w-4 text-steel-500 transition-transform ${userMenuOpen ? 'rotate-180' : ''}`} />
                </button>
                {userMenuOpen && (
                  <>
                    <div className="fixed inset-0 z-10" onClick={() => setUserMenuOpen(false)} aria-hidden />
                    <div className="absolute right-0 top-full z-20 mt-1 w-48 rounded-xl border border-steel-200 bg-white py-2 shadow-lg">
                      <div className="border-b border-steel-100 px-4 py-2">
                        <p className="truncate text-sm font-medium text-primary">{user?.fullName || 'Administrador'}</p>
                        <p className="truncate text-xs text-steel-500">{user?.email}</p>
                      </div>
                      <Link
                        href="/"
                        onClick={() => setUserMenuOpen(false)}
                        className="flex items-center gap-2 px-4 py-2.5 text-sm text-steel-700 hover:bg-steel-50"
                      >
                        <Home className="h-4 w-4" />
                        Ver sitio web
                      </Link>
                      <button
                        type="button"
                        onClick={() => { setUserMenuOpen(false); handleLogout(); }}
                        className="flex w-full items-center gap-2 px-4 py-2.5 text-left text-sm text-red-600 hover:bg-red-50"
                      >
                        <LogOut className="h-4 w-4" />
                        Cerrar sesión
                      </button>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        </header>

        <main className="p-4 sm:p-6 lg:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}
