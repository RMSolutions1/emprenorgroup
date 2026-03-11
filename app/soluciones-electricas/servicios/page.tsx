import type { Metadata } from 'next';
import Link from 'next/link';
import { HeroSection } from '@/components/hero/HeroSection';
import { ProjectGallery } from '@/components/projects/ProjectGallery';
import { ImageGallery } from '@/components/gallery/ImageGallery';
import {
  SOLUCIONES_ELECTRICAS_SERVICIOS,
  SOLUCIONES_ELECTRICAS_SECTORES,
  SOLUCIONES_ELECTRICAS_PROYECTOS,
  GALERIA_SOLUCIONES_ELECTRICAS,
} from '@/lib/soluciones-electricas-data';
import { Zap, Building2, Store, Home, MapPin, CheckCircle2 } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Servicios | Soluciones Eléctricas',
  description: 'Instalaciones eléctricas de baja, media y alta tensión. Subestaciones, tableros, puesta a tierra y automatización según AEA 90364 e IRAM 2071.',
};

const SECTOR_ICONS = [Building2, Store, Home, MapPin];

export default function SolucionesElectricasServiciosPage() {
  const projectItems = SOLUCIONES_ELECTRICAS_PROYECTOS.map((p) => ({
    id: p.id,
    title: p.title,
    type: p.type,
    description: p.description,
    image: p.image,
    href: '/soluciones-electricas/proyectos',
    category: p.category,
  }));

  return (
    <>
      <HeroSection
        title="Nuestros servicios"
        subtitle="Instalaciones eléctricas para industria, comercio e infraestructura. Proyectos certificados según normativa vigente."
        imageSrc="https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=1920&q=80"
        imageAlt="Servicios eléctricos"
        ctaText="Solicitar cotización"
        ctaHref="/soluciones-electricas/cotizacion"
      />

      <section className="section-padding bg-white">
        <div className="container-custom mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="heading-2">Soluciones eléctricas integrales</h2>
            <p className="mt-4 text-steel-600">
              Desde instalaciones residenciales y comerciales hasta subestaciones y redes de media y alta tensión. 
              Diseño, ejecución y documentación conforme a AEA 90364 e IRAM 2071, con ingenieros matriculados.
            </p>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {SOLUCIONES_ELECTRICAS_SERVICIOS.map((s) => (
              <div
                key={s.title}
                className="group rounded-xl border border-steel-200 bg-steel-50/30 p-6 transition hover:border-accent/30 hover:shadow-md"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary text-accent transition group-hover:bg-accent group-hover:text-white">
                  <Zap className="h-6 w-6" />
                </div>
                <h3 className="mt-4 font-semibold text-primary">{s.title}</h3>
                <p className="mt-2 text-sm text-steel-600">{s.description}</p>
              </div>
            ))}
          </div>
          <div className="mt-10 flex justify-center">
            <Link
              href="/soluciones-electricas/cotizacion"
              className="rounded-lg bg-accent px-6 py-3 font-medium text-white hover:bg-accent-light"
            >
              Solicitar cotización
            </Link>
          </div>
        </div>
      </section>

      <section className="section-padding bg-steel-50">
        <div className="container-custom mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="heading-2">Sectores que atendemos</h2>
          <p className="mt-2 max-w-2xl text-steel-600">
            Experiencia en instalaciones eléctricas para distintos tipos de proyectos y usos.
          </p>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {SOLUCIONES_ELECTRICAS_SECTORES.map((s, i) => {
              const Icon = SECTOR_ICONS[i] ?? Zap;
              return (
                <div key={s.title} className="rounded-xl border border-steel-200 bg-white p-6 shadow-sm">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-accent">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-4 font-semibold text-primary">{s.title}</h3>
                  <p className="mt-2 text-sm text-steel-600">{s.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-custom mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-accent/20 bg-accent/5 px-6 py-8 sm:px-10">
            <h2 className="heading-2 flex items-center gap-2 text-primary">
              <CheckCircle2 className="h-8 w-8 text-accent" />
              Por qué elegirnos
            </h2>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              <li className="flex items-start gap-2 text-steel-700">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
                Proyectos firmados por profesionales matriculados
              </li>
              <li className="flex items-start gap-2 text-steel-700">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
                Cumplimiento AEA 90364 e IRAM 2071
              </li>
              <li className="flex items-start gap-2 text-steel-700">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
                Documentación as-built y certificados de puesta a tierra
              </li>
              <li className="flex items-start gap-2 text-steel-700">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
                Presupuestos en menos de 48 horas
              </li>
              <li className="flex items-start gap-2 text-steel-700">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
                Cobertura en Salta, Jujuy, Tucumán y Formosa
              </li>
              <li className="flex items-start gap-2 text-steel-700">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
                Soporte post-entrega y ampliaciones
              </li>
            </ul>
          </div>
        </div>
      </section>
      <section className="section-padding bg-white">
        <div className="container-custom mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="heading-2">Proyectos</h2>
          <div className="mt-12">
            <ProjectGallery projects={projectItems} columns={3} />
          </div>
          <div className="mt-8 text-center">
            <Link href="/soluciones-electricas/proyectos" className="rounded-lg border border-primary px-4 py-2 font-medium text-primary hover:bg-primary hover:text-white">Ver todos</Link>
          </div>
        </div>
      </section>
      <section className="section-padding bg-steel-50">
        <div className="container-custom mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="heading-2">Galería</h2>
          <div className="mt-12">
            <ImageGallery images={GALERIA_SOLUCIONES_ELECTRICAS} columns={4} />
          </div>
        </div>
      </section>
    </>
  );
}
