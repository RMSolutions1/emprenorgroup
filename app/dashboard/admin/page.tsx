'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from 'recharts';
import {
  Mail,
  FileText,
  Briefcase,
  FolderKanban,
  Newspaper,
  Building2,
  Users,
  Settings,
  TrendingUp,
  TrendingDown,
  Clock,
  CheckCircle2,
  AlertCircle,
  ArrowRight,
} from 'lucide-react';
import { getToken } from '@/lib/auth-client';

type Stats = {
  contacts: number;
  requests: number;
  projects: number;
  blog: number;
  contactsNew: number;
  requestsPending: number;
  contactsLast7: number;
  contactsPrev7: number;
  requestsLast7: number;
  requestsPrev7: number;
  contactsByDay: { date: string; contactos: number }[];
  requestsByDay: { date: string; solicitudes: number }[];
  requestsBySource: { name: string; value: number }[];
};

function trendPercent(current: number, previous: number): number | null {
  if (previous === 0) return current > 0 ? 100 : null;
  return Math.round(((current - previous) / previous) * 100);
}

const QUICK_LINKS = [
  { href: '/dashboard/admin/contactos', label: 'Contactos', icon: Mail, color: 'bg-blue-500' },
  { href: '/dashboard/admin/solicitudes', label: 'Solicitudes', icon: FileText, color: 'bg-amber-500' },
  { href: '/dashboard/admin/servicios', label: 'Servicios', icon: Briefcase, color: 'bg-accent' },
  { href: '/dashboard/admin/proyectos', label: 'Proyectos', icon: FolderKanban, color: 'bg-indigo-500' },
  { href: '/dashboard/admin/blog', label: 'Blog', icon: Newspaper, color: 'bg-pink-500' },
  { href: '/dashboard/admin/faq', label: 'FAQ', icon: FileText, color: 'bg-cyan-500' },
  { href: '/dashboard/admin/clientes', label: 'Clientes', icon: Building2, color: 'bg-teal-500' },
  { href: '/dashboard/admin/oficinas', label: 'Oficinas', icon: Building2, color: 'bg-emerald-500' },
  { href: '/dashboard/admin/usuarios', label: 'Usuarios', icon: Users, color: 'bg-violet-500' },
  { href: '/dashboard/admin/configuracion', label: 'Configuración', icon: Settings, color: 'bg-steel-500' },
];

const CHART_COLORS = ['#0ea5e9', '#f59e0b', '#10b981', '#8b5cf6', '#ec4899'];

export default function AdminDashboardPage() {
  const [stats, setStats] = useState<Stats | null>(null);

  useEffect(() => {
    const token = getToken();
    if (!token) return;
    fetch('/api/admin/stats', { headers: { Authorization: `Bearer ${token}` } })
      .then((res) => (res.ok ? res.json() : null))
      .then((data: Stats | null) => data && setStats(data))
      .catch(() => {});
  }, []);

  const contactsTrend = stats ? trendPercent(stats.contactsLast7, stats.contactsPrev7) : null;
  const requestsTrend = stats ? trendPercent(stats.requestsLast7, stats.requestsPrev7) : null;

  const kpiCards = [
    {
      label: 'Contactos totales',
      value: stats?.contacts ?? '—',
      icon: Mail,
      trend: contactsTrend,
      trendLabel: 'vs semana anterior',
      color: 'text-blue-600',
      bgColor: 'bg-blue-500',
    },
    {
      label: 'Solicitudes totales',
      value: stats?.requests ?? '—',
      icon: FileText,
      trend: requestsTrend,
      trendLabel: 'vs semana anterior',
      color: 'text-amber-600',
      bgColor: 'bg-amber-500',
    },
    {
      label: 'Contactos nuevos',
      value: stats?.contactsNew ?? '—',
      icon: Clock,
      trend: null,
      trendLabel: 'Sin leer',
      color: 'text-cyan-600',
      bgColor: 'bg-cyan-500',
    },
    {
      label: 'Solicitudes pendientes',
      value: stats?.requestsPending ?? '—',
      icon: AlertCircle,
      trend: null,
      trendLabel: 'Requieren atención',
      color: 'text-amber-600',
      bgColor: 'bg-amber-500',
    },
    {
      label: 'Proyectos activos',
      value: stats?.projects ?? '—',
      icon: FolderKanban,
      trend: null,
      trendLabel: 'Publicados',
      color: 'text-accent',
      bgColor: 'bg-accent',
    },
    {
      label: 'Artículos blog',
      value: stats?.blog ?? '—',
      icon: CheckCircle2,
      trend: null,
      trendLabel: 'Publicados',
      color: 'text-emerald-600',
      bgColor: 'bg-emerald-500',
    },
  ];

  const hasPending = stats && (stats.contactsNew > 0 || stats.requestsPending > 0);

  const activityData = (() => {
    if (!stats?.contactsByDay?.length && !stats?.requestsByDay?.length) return [];
    const byDate: Record<string, { date: string; contactos: number; solicitudes: number }> = {};
    stats.contactsByDay?.forEach((d) => {
      byDate[d.date] = { date: d.date, contactos: d.contactos, solicitudes: 0 };
    });
    stats.requestsByDay?.forEach((d) => {
      if (!byDate[d.date]) byDate[d.date] = { date: d.date, contactos: 0, solicitudes: 0 };
      byDate[d.date].solicitudes = d.solicitudes;
    });
    return Object.values(byDate).sort((a, b) => a.date.localeCompare(b.date));
  })();

  const sourceData = stats?.requestsBySource ?? [];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-primary sm:text-3xl">Panel de administración</h1>
        <p className="mt-1 text-steel-600">
          Resumen del sitio y acceso rápido a todas las secciones.
        </p>
      </div>

      {/* KPI cards with trends */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
        {kpiCards.map((card) => {
          const Icon = card.icon;
          return (
            <div
              key={card.label}
              className="rounded-xl border border-steel-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-md"
            >
              <div className="flex items-start justify-between">
                <div className={`rounded-lg p-2.5 ${card.bgColor} bg-opacity-10`}>
                  <Icon className={`h-5 w-5 ${card.color}`} />
                </div>
                {card.trend !== null && card.trend !== undefined && (
                  <span
                    className={`flex items-center gap-0.5 text-xs font-medium ${
                      card.trend >= 0 ? 'text-emerald-600' : 'text-red-600'
                    }`}
                  >
                    {card.trend >= 0 ? <TrendingUp className="h-3.5 w-3.5" /> : <TrendingDown className="h-3.5 w-3.5" />}
                    {card.trend >= 0 ? '+' : ''}{card.trend}%
                  </span>
                )}
              </div>
              <p className="mt-4 text-2xl font-bold text-primary">{card.value}</p>
              <p className="mt-1 text-sm font-medium text-primary">{card.label}</p>
              <p className="text-xs text-steel-500">{card.trendLabel}</p>
            </div>
          );
        })}
      </div>

      {/* Alert */}
      {hasPending && stats && (
        <div className="flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4 shadow-sm">
          <AlertCircle className="h-5 w-5 shrink-0 text-amber-600" />
          <div>
            <p className="font-medium text-amber-800">Acciones pendientes</p>
            <p className="text-sm text-amber-700">
              {stats.requestsPending > 0 && stats.contactsNew > 0 && (
                <>Tienes {stats.requestsPending} solicitudes y {stats.contactsNew} contactos nuevos sin atender.</>
              )}
              {stats.requestsPending > 0 && stats.contactsNew === 0 && (
                <>{stats.requestsPending} solicitudes pendientes de respuesta.</>
              )}
              {stats.requestsPending === 0 && stats.contactsNew > 0 && (
                <>{stats.contactsNew} mensajes de contacto nuevos.</>
              )}
            </p>
            <div className="mt-3 flex gap-3">
              <Link
                href="/dashboard/admin/contactos"
                className="text-sm font-medium text-amber-800 underline hover:no-underline"
              >
                Ver contactos
              </Link>
              <Link
                href="/dashboard/admin/solicitudes"
                className="text-sm font-medium text-amber-800 underline hover:no-underline"
              >
                Ver solicitudes
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* Charts row */}
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="rounded-xl border border-steel-200 bg-white p-6 shadow-sm lg:col-span-2">
          <h2 className="text-lg font-semibold text-primary">Actividad últimos 14 días</h2>
          <p className="mt-1 text-sm text-steel-500">Contactos y solicitudes por día</p>
          <div className="mt-6 h-72">
            {activityData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={activityData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorContactos" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#0ea5e9" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="colorSolicitudes" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#f59e0b" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey="date" tick={{ fontSize: 11 }} tickFormatter={(v) => String(v).slice(0, 10).slice(5) || v} />
                  <YAxis allowDecimals={false} tick={{ fontSize: 11 }} />
                  <Tooltip
                    labelFormatter={(v) => `Fecha: ${v}`}
                    contentStyle={{ borderRadius: '8px', border: '1px solid #e2e8f0' }}
                  />
                  <Area type="monotone" dataKey="contactos" name="Contactos" stroke="#0ea5e9" fill="url(#colorContactos)" strokeWidth={2} />
                  <Area type="monotone" dataKey="solicitudes" name="Solicitudes" stroke="#f59e0b" fill="url(#colorSolicitudes)" strokeWidth={2} />
                </AreaChart>
              </ResponsiveContainer>
            ) : (
              <div className="flex h-full items-center justify-center rounded-lg bg-steel-50 text-steel-500">
                Sin datos en los últimos 14 días
              </div>
            )}
          </div>
        </div>

        <div className="rounded-xl border border-steel-200 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-primary">Solicitudes por origen</h2>
          <p className="mt-1 text-sm text-steel-500">Últimos 30 días</p>
          <div className="mt-6 h-72">
            {sourceData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={sourceData}
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={80}
                    paddingAngle={2}
                    dataKey="value"
                    nameKey="name"
                    label={({ name, value }) => `${name}: ${value}`}
                  >
                    {sourceData.map((_, i) => (
                      <Cell key={i} fill={CHART_COLORS[i % CHART_COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={{ borderRadius: '8px', border: '1px solid #e2e8f0' }} />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <div className="flex h-full items-center justify-center rounded-lg bg-steel-50 text-steel-500">
                Sin datos en los últimos 30 días
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Quick access */}
      <div className="rounded-xl border border-steel-200 bg-white p-6 shadow-sm">
        <h2 className="text-lg font-semibold text-primary">Acceso rápido</h2>
        <p className="mt-1 text-sm text-steel-500">Gestionar contenido y configuración del sitio</p>
        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {QUICK_LINKS.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className="group flex items-center gap-4 rounded-lg border border-steel-100 p-4 transition-all hover:border-accent/30 hover:bg-steel-50/50"
              >
                <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${item.color} text-white`}>
                  <Icon className="h-5 w-5" />
                </div>
                <span className="font-medium text-primary group-hover:text-accent">{item.label}</span>
                <ArrowRight className="ml-auto h-4 w-4 text-steel-400 opacity-0 transition-opacity group-hover:opacity-100" />
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
