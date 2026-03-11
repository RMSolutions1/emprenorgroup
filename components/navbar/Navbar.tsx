'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ChevronDown, LogIn, Building2 } from 'lucide-react';
import { MAIN_NAV, SERVICIO_SUB_NAV, SERVICIO_SLUGS, type ServicioSlug } from '@/lib/constants';
import { usePublicServices } from '@/lib/site-config-context';

function getServicioFromPath(pathname: string): ServicioSlug | null {
  const segment = pathname.split('/')[1] || '';
  return (SERVICIO_SLUGS as readonly string[]).includes(segment) ? (segment as ServicioSlug) : null;
}

export function Navbar() {
  const pathname = usePathname();
  const services = usePublicServices();
  const servicioSlug = getServicioFromPath(pathname);
  const [open, setOpen] = useState(false);
  const [serviciosOpen, setServiciosOpen] = useState(false);

  const servicio = services.find((s) => s.slug === servicioSlug);
  const subNav = servicioSlug ? SERVICIO_SUB_NAV(servicioSlug) : null;

  return (
    <header className="sticky top-0 z-50 w-full border-b border-steel-200/50 bg-white/95 backdrop-blur-md supports-[backdrop-filter]:bg-white/80">
      <nav className="container-custom mx-auto flex h-20 max-w-7xl items-center justify-between">
        {/* Logo */}
        <Link
          href="/"
          className="flex items-center gap-3 transition hover:opacity-90"
          aria-label="Grupo Emprenor - Inicio"
        >
          <Image
            src="/images/logo-emprenor.png"
            alt="Grupo Emprenor"
            width={180}
            height={48}
            className="h-10 w-auto object-contain lg:h-12"
            priority
          />
          {servicio && (
            <span className="hidden text-xs text-steel-500 lg:block">
              {servicio.short_title}
            </span>
          )}
        </Link>

        {/* Desktop: main nav or service sub-nav */}
        <div className="hidden items-center gap-1 lg:flex">
          {subNav ? (
            <>
              {subNav.map((link) => {
                const isActive =
                  link.href === pathname ||
                  (link.href !== `/${servicioSlug}` && pathname.startsWith(link.href));
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`rounded-lg px-4 py-2 text-sm font-medium transition ${
                      isActive
                        ? 'bg-accent/10 text-accent'
                        : 'text-steel-600 hover:bg-steel-100 hover:text-primary'
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
              <Link
                href="/"
                className="ml-2 rounded-lg border border-steel-200 px-4 py-2 text-sm font-medium text-steel-600 transition hover:border-accent hover:text-accent"
              >
                Ver sitio principal
              </Link>
            </>
          ) : (
            <>
              {MAIN_NAV.map((link) => {
                if (link.href === '/servicios') {
                  return (
                    <div key={link.href} className="relative">
                      <button
                        type="button"
                        onClick={() => setServiciosOpen(!serviciosOpen)}
                        className="flex items-center gap-1 rounded-lg px-4 py-2 text-sm font-medium text-steel-600 transition hover:bg-steel-100 hover:text-primary"
                      >
                        {link.label}
                        <ChevronDown className={`h-4 w-4 transition-transform ${serviciosOpen ? 'rotate-180' : ''}`} />
                      </button>
                      <AnimatePresence>
                        {serviciosOpen && (
                          <motion.div
                            initial={{ opacity: 0, y: -8 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -8 }}
                            className="absolute right-0 top-full z-50 mt-2 w-80 rounded-2xl border border-steel-200 bg-white p-2 shadow-xl"
                          >
                            <Link
                              href="/servicios"
                              className="flex items-center gap-3 rounded-xl border-b border-steel-100 p-3 text-sm font-medium text-accent transition hover:bg-accent/5"
                              onClick={() => setServiciosOpen(false)}
                            >
                              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10">
                                <Building2 className="h-5 w-5 text-accent" />
                              </div>
                              <div>
                                <span className="block">Ver todos los servicios</span>
                                <span className="text-xs text-steel-500">Explora nuestras divisiones</span>
                              </div>
                            </Link>
                            <p className="px-3 py-2 text-xs font-semibold uppercase tracking-wider text-steel-400">
                              Divisiones
                            </p>
                            {services.map((s) => (
                              <Link
                                key={s.slug}
                                href={`/${s.slug}`}
                                className="block rounded-xl px-3 py-2.5 text-sm text-steel-700 transition hover:bg-steel-50 hover:text-primary"
                                onClick={() => setServiciosOpen(false)}
                              >
                                {s.title}
                              </Link>
                            ))}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                }
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`rounded-lg px-4 py-2 text-sm font-medium transition ${
                      isActive 
                        ? 'bg-accent/10 text-accent' 
                        : 'text-steel-600 hover:bg-steel-100 hover:text-primary'
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </>
          )}
          
          {/* CTA buttons: teléfono en TopBar, aquí solo login */}
          <div className="ml-4 flex items-center gap-2 border-l border-steel-200 pl-4">
            <Link
              href="/login"
              className="flex items-center gap-2 rounded-xl bg-accent px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-accent/20 transition hover:bg-accent-dark"
            >
              <LogIn className="h-4 w-4" />
              Iniciar sesión
            </Link>
          </div>
        </div>

        {/* Mobile buttons */}
        <div className="flex items-center gap-2 lg:hidden">
          <Link
            href="/login"
            className="rounded-xl bg-accent p-2.5 text-white shadow-lg shadow-accent/20 hover:bg-accent-dark"
            aria-label="Iniciar sesión"
          >
            <LogIn className="h-5 w-5" />
          </Link>
          <button
            type="button"
            aria-label="Abrir menu"
            className="rounded-xl p-2.5 text-primary hover:bg-steel-100"
            onClick={() => setOpen(true)}
          >
            <Menu className="h-6 w-6" />
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-primary/30 backdrop-blur-sm lg:hidden"
            onClick={() => setOpen(false)}
          >
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.25 }}
              className="absolute right-0 top-0 flex h-full w-80 max-w-[90vw] flex-col border-l border-steel-200 bg-white shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex h-20 items-center justify-between border-b border-steel-100 px-5">
                <span className="text-lg font-bold text-primary">Menu</span>
                <button
                  type="button"
                  aria-label="Cerrar menu"
                  className="rounded-xl p-2 hover:bg-steel-100"
                  onClick={() => setOpen(false)}
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <div className="flex-1 overflow-y-auto p-5">
                {subNav ? (
                  <>
                    <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-steel-400">
                      {servicio?.title ?? servicioSlug}
                    </p>
                    <ul className="space-y-1">
                      {subNav.map((link) => (
                        <li key={link.href}>
                          <Link
                            href={link.href}
                            className="block rounded-xl px-4 py-3 text-steel-700 hover:bg-steel-100 hover:text-primary"
                            onClick={() => setOpen(false)}
                          >
                            {link.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                    <Link
                      href="/"
                      className="mt-4 block rounded-xl border border-steel-200 px-4 py-3 text-center text-sm font-medium text-steel-600"
                      onClick={() => setOpen(false)}
                    >
                      Ver sitio principal
                    </Link>
                  </>
                ) : (
                  <ul className="space-y-1">
                    {MAIN_NAV.map((link) => (
                      <li key={link.href}>
                        <Link
                          href={link.href}
                          className="block rounded-xl px-4 py-3 text-steel-700 hover:bg-steel-100 hover:text-primary"
                          onClick={() => setOpen(false)}
                        >
                          {link.label}
                        </Link>
                      </li>
                    ))}
                    <li className="border-t border-steel-100 pt-4">
                      <p className="mb-2 px-4 text-xs font-semibold uppercase tracking-wider text-steel-400">
                        Divisiones
                      </p>
                      {services.map((s) => (
                        <Link
                          key={s.slug}
                          href={`/${s.slug}`}
                          className="block rounded-xl px-4 py-2.5 text-sm text-steel-700 hover:bg-steel-100 hover:text-primary"
                          onClick={() => setOpen(false)}
                        >
                          {s.title}
                        </Link>
                      ))}
                    </li>
                  </ul>
                )}
              </div>
              <div className="border-t border-steel-100 p-5">
                <Link
                  href="/login"
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-accent px-4 py-3.5 font-semibold text-white shadow-lg shadow-accent/20 hover:bg-accent-dark"
                  onClick={() => setOpen(false)}
                >
                  <LogIn className="h-5 w-5" />
                  Iniciar sesión
                </Link>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
