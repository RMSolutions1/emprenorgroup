'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Mail, Phone, MapPin, MessageCircle, ArrowRight, Facebook, Instagram, Linkedin } from 'lucide-react';
import { MAIN_NAV } from '@/lib/constants';
import { useSiteConfig, usePublicServices } from '@/lib/site-config-context';

const currentYear = new Date().getFullYear();

export function Footer() {
  const config = useSiteConfig();
  const services = usePublicServices();

  return (
    <footer className="bg-primary text-white">
      {/* CTA Section */}
      <div className="border-b border-white/10">
        <div className="container-custom mx-auto max-w-7xl py-16">
          <div className="flex flex-col items-center justify-between gap-6 rounded-2xl bg-accent/10 p-8 sm:flex-row sm:p-10">
            <div>
              <h3 className="text-2xl font-bold text-white sm:text-3xl">
                Listo para comenzar tu proyecto?
              </h3>
              <p className="mt-2 text-steel-300">
                Contactanos hoy y recibe una cotizacion gratuita
              </p>
            </div>
            <Link
              href="/contacto"
              className="inline-flex items-center gap-2 rounded-xl bg-accent px-8 py-4 font-semibold text-white shadow-lg shadow-accent/30 transition hover:bg-accent-light"
            >
              Solicitar cotizacion
              <ArrowRight className="h-5 w-5" />
            </Link>
          </div>
        </div>
      </div>

      {/* Main footer */}
      <div className="container-custom mx-auto max-w-7xl py-16">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="inline-flex items-center gap-3" aria-label="Grupo Emprenor - Inicio">
              <Image
                src="/images/logo-emprenor-white.png"
                alt="Grupo Emprenor"
                width={180}
                height={48}
                className="h-10 w-auto object-contain lg:h-12"
              />
            </Link>
            <p className="mt-4 text-sm text-steel-400 leading-relaxed">
              {config.tagline ?? ''} Soluciones integrales en construccion, instalaciones y servicios en el NOA.
            </p>
            <div className="mt-6 flex gap-3">
              <a
                href="#"
                className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/5 text-steel-400 transition hover:bg-accent hover:text-white"
                aria-label="Facebook"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/5 text-steel-400 transition hover:bg-accent hover:text-white"
                aria-label="Instagram"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/5 text-steel-400 transition hover:bg-accent hover:text-white"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="mb-5 text-sm font-semibold uppercase tracking-wider text-accent">
              Navegacion
            </h4>
            <ul className="space-y-3">
              {MAIN_NAV.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-steel-400 transition hover:text-accent">
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/calculadora" className="text-sm text-steel-400 transition hover:text-accent">
                  Calcular presupuesto
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="mb-5 text-sm font-semibold uppercase tracking-wider text-accent">
              Servicios
            </h4>
            <ul className="space-y-3">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link href={`/${s.slug}`} className="text-sm text-steel-400 transition hover:text-accent">
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="mb-5 text-sm font-semibold uppercase tracking-wider text-accent">
              Contacto
            </h4>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 shrink-0 text-accent" />
                <span className="text-steel-400">{config.address ?? ''}</span>
              </li>
              <li>
                <a 
                  href={`tel:${(config.phoneRaw ?? config.phone ?? '').replace(/\s/g, '')}`} 
                  className="flex items-center gap-3 text-steel-400 transition hover:text-accent"
                >
                  <Phone className="h-5 w-5 shrink-0 text-accent" />
                  {config.phone ?? ''}
                </a>
              </li>
              <li>
                <a 
                  href={`mailto:${config.email ?? ''}`} 
                  className="flex items-center gap-3 text-steel-400 transition hover:text-accent"
                >
                  <Mail className="h-5 w-5 shrink-0 text-accent" />
                  {config.email ?? ''}
                </a>
              </li>
              <li className="pt-2">
                <a
                  href={config.whatsappUrl ?? '#'}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-green-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-green-700"
                >
                  <MessageCircle className="h-5 w-5" /> 
                  WhatsApp directo
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="container-custom mx-auto max-w-7xl py-6">
          <div className="flex flex-col items-center justify-between gap-4 text-center text-sm text-steel-500 sm:flex-row sm:text-left">
            <p>
              {currentYear} {config.name ?? 'EMPRENOR'}. Todos los derechos reservados.
            </p>
            {(config.legalName ?? '') && (
              <p>
                {config.legalName} | CUIT {config.cuit ?? ''}
              </p>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}
