'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { LogIn, ArrowLeft, Shield } from 'lucide-react';
import { SITE_CONFIG } from '@/lib/constants';
import { setToken } from '@/lib/auth-client';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.trim(), password }),
      });
      const json = await res.json();
      if (!res.ok) {
        setError(json.error || 'Error al iniciar sesion.');
        return;
      }
      if (json.token) setToken(json.token);
      const role = json.user?.role || 'cliente';
      if (role === 'administracion') router.push('/dashboard/admin');
      else router.push(`/dashboard/${role}`);
    } catch {
      setError('Error de conexion. Intente de nuevo.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex min-h-screen">
      {/* Left side - Branding */}
      <div className="hidden w-1/2 bg-primary-dark lg:flex lg:flex-col lg:justify-between lg:p-12">
        <div>
          <Link href="/" className="inline-block" aria-label="Grupo Emprenor - Inicio">
            <Image
              src="/images/logo-emprenor-white.png"
              alt="Grupo Emprenor"
              width={200}
              height={52}
              className="h-12 w-auto object-contain"
            />
          </Link>
        </div>
        
        <div className="max-w-md">
          <h2 className="text-3xl font-bold text-white">
            Plataforma de gestion empresarial
          </h2>
          <p className="mt-4 text-lg text-steel-400">
            Acceda a su panel personalizado para gestionar proyectos, cotizaciones y mas.
          </p>
          <div className="mt-8 flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent/10">
              <Shield className="h-6 w-6 text-accent" />
            </div>
            <div>
              <p className="font-medium text-white">Acceso seguro</p>
              <p className="text-sm text-steel-400">Conexion cifrada de extremo a extremo</p>
            </div>
          </div>
        </div>

        <p className="text-sm text-steel-500">
          2024 {SITE_CONFIG.name}. Todos los derechos reservados.
        </p>
      </div>

      {/* Right side - Form */}
      <div className="flex w-full flex-col justify-center px-6 py-12 lg:w-1/2 lg:px-12">
        <div className="mx-auto w-full max-w-md">
          <Link
            href="/"
            className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-steel-600 hover:text-accent"
          >
            <ArrowLeft className="h-4 w-4" />
            Volver al sitio
          </Link>

          <div className="mb-8">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-accent lg:hidden">
              <LogIn className="h-6 w-6 text-white" />
            </div>
            <h1 className="text-2xl font-bold text-primary sm:text-3xl">Iniciar sesion</h1>
            <p className="mt-2 text-steel-600">
              Ingrese sus credenciales para acceder al sistema
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-primary">
                Usuario o correo electronico
              </label>
              <input
                id="email"
                type="text"
                autoComplete="username"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="mt-2 w-full rounded-xl border border-steel-300 px-4 py-3 text-primary transition focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
                placeholder="ejemplo@correo.com"
              />
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium text-primary">
                Contrasena
              </label>
              <input
                id="password"
                type="password"
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="mt-2 w-full rounded-xl border border-steel-300 px-4 py-3 text-primary transition focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
                placeholder="Ingrese su contrasena"
              />
            </div>

            {error && (
              <div className="rounded-xl bg-red-50 border border-red-200 px-4 py-3">
                <p className="text-sm text-red-800">{error}</p>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-xl bg-accent px-4 py-3.5 font-semibold text-white transition hover:bg-accent-dark disabled:opacity-60"
            >
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <svg className="h-5 w-5 animate-spin" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                  </svg>
                  Ingresando...
                </span>
              ) : (
                'Ingresar al sistema'
              )}
            </button>

            <div className="relative my-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-steel-200"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="bg-white px-4 text-steel-500">Acceso por roles</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 text-center text-sm">
              <div className="rounded-lg bg-steel-50 px-3 py-2 text-steel-600">Cliente</div>
              <div className="rounded-lg bg-steel-50 px-3 py-2 text-steel-600">Proveedor</div>
              <div className="rounded-lg bg-steel-50 px-3 py-2 text-steel-600">Empleado</div>
              <div className="rounded-lg bg-steel-50 px-3 py-2 text-steel-600">Empresa</div>
            </div>

            <p className="mt-6 text-center text-sm text-steel-500">
              Primera vez?{' '}
              <Link href="/login/setup" className="font-medium text-accent hover:underline">
                Configurar administrador
              </Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}
