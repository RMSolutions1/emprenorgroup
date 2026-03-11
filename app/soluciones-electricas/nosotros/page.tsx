import type { Metadata } from 'next';
import Link from 'next/link';
import { HeroSection } from '@/components/hero/HeroSection';
import {
  SOLUCIONES_ELECTRICAS_NOSOTROS,
} from '@/lib/soluciones-electricas-data';
import { Zap, Shield, FileCheck, CheckCircle2, Award, Headphones } from 'lucide-react';

const VALOR_ICONS = [Shield, Award, FileCheck, Headphones] as const;

export const metadata: Metadata = {
  title: 'Nosotros | Soluciones Eléctricas',
  description: 'Equipo y metodología de Emprenor Soluciones Eléctricas. Instalaciones eléctricas certificadas según AEA 90364 e IRAM 2071.',
};

export default function SolucionesElectricasNosotrosPage() {
  const { intro, mision, valores, metodologia, certificaciones } = SOLUCIONES_ELECTRICAS_NOSOTROS;

  return (
    <>
      <HeroSection
        title="Nosotros"
        subtitle="Instalaciones eléctricas de baja, media y alta tensión. Ingeniería y ejecución certificada en el NOA."
        imageSrc="https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=1920&q=80"
        imageAlt="Soluciones Eléctricas"
        ctaText="Contactar"
        ctaHref="/soluciones-electricas/contacto"
      />

      <section className="section-padding bg-white">
        <div className="container-custom mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl">
            <h2 className="heading-2">Sobre Soluciones Eléctricas</h2>
            <p className="mt-4 text-lg text-steel-600">{intro}</p>
            <p className="mt-4 text-steel-600">{mision}</p>
          </div>
        </div>
      </section>

      <section className="section-padding bg-steel-50">
        <div className="container-custom mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="heading-2 text-center">Nuestros valores</h2>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {valores.map((v, i) => {
              const Icon = VALOR_ICONS[i] ?? Shield;
              return (
              <div key={v.title} className="rounded-xl border border-steel-200 bg-white p-6 shadow-sm">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary text-accent">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="mt-4 font-semibold text-primary">{v.title}</h3>
                <p className="mt-2 text-sm text-steel-600">{v.description}</p>
              </div>
            );
            })}
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-custom mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="heading-2">Metodología de trabajo</h2>
          <p className="mt-2 max-w-2xl text-steel-600">
            Trabajamos con un proceso claro desde el relevamiento hasta la entrega documentada.
          </p>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {metodologia.map((m, i) => (
              <div key={m.step} className="rounded-xl border border-steel-200 bg-steel-50/50 p-6">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-accent text-sm font-bold text-white">
                  {i + 1}
                </span>
                <h3 className="mt-4 font-semibold text-primary">{m.step}</h3>
                <p className="mt-2 text-sm text-steel-600">{m.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-steel-50">
        <div className="container-custom mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="heading-2 flex items-center gap-2">
            <Award className="h-8 w-8 text-accent" />
            Normativas y certificaciones
          </h2>
          <p className="mt-2 max-w-2xl text-steel-600">
            Nuestros proyectos se desarrollan conforme a la normativa vigente y las mejores prácticas del sector.
          </p>
          <ul className="mt-8 space-y-4">
            {certificaciones.map((item, i) => (
              <li key={i} className="flex items-start gap-3 rounded-lg border border-steel-200 bg-white px-4 py-3">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
                <span className="text-steel-700">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section-padding bg-primary text-white">
        <div className="container-custom mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="heading-2 text-white">¿Trabajamos juntos?</h2>
          <p className="mx-auto mt-4 max-w-xl text-steel-200">
            Contáctenos para presupuestos de instalaciones eléctricas, subestaciones, tableros o automatización. Respuesta en menos de 48 horas.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              href="/soluciones-electricas/contacto"
              className="inline-flex items-center gap-2 rounded-lg bg-accent px-6 py-3 font-medium text-white hover:bg-accent-light"
            >
              Contactar
            </Link>
            <Link
              href="/soluciones-electricas/cotizacion"
              className="inline-flex items-center gap-2 rounded-lg border border-white/50 px-6 py-3 font-medium text-white hover:bg-white/10"
            >
              <Zap className="h-5 w-5" />
              Solicitar cotización
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
