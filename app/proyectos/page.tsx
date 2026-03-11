import type { Metadata } from 'next';
import Link from 'next/link';
import { ProjectGallery } from '@/components/projects/ProjectGallery';
import { FEATURED_PROJECTS } from '@/lib/home-data';
import { ARQUITECTURA_PROYECTOS } from '@/lib/arquitectura-data';
import { INGENIERIA_PROYECTOS } from '@/lib/ingenieria-data';
import { REFRIGERACION_PROYECTOS } from '@/lib/refrigeracion-data';
import { SOLUCIONES_ELECTRICAS_PROYECTOS } from '@/lib/soluciones-electricas-data';
import { getPublicProjects, mapPublicProjectsToGalleryItems } from '@/lib/public-data';
import { FolderKanban, ArrowRight } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Proyectos | EMPRENOR',
  description:
    'Portafolio de proyectos de Grupo Emprenor: construcción, ingeniería, electricidad, refrigeración y viviendas en el NOA.',
};

function toProjectItem(p: { id: string; title: string; type: string; description: string; image: string; category: string }) {
  return { id: p.id, title: p.title, type: p.type, description: p.description, image: p.image, href: '/proyectos', category: p.category };
}

const STATIC_PROJECTS = [
  ...FEATURED_PROJECTS,
  ...ARQUITECTURA_PROYECTOS.map(toProjectItem),
  ...INGENIERIA_PROYECTOS.map(toProjectItem),
  ...REFRIGERACION_PROYECTOS.map(toProjectItem),
  ...SOLUCIONES_ELECTRICAS_PROYECTOS.map(toProjectItem),
];

export default async function ProyectosPage() {
  const fromDb = await getPublicProjects();
  const projects = fromDb.length > 0
    ? mapPublicProjectsToGalleryItems(fromDb)
    : STATIC_PROJECTS;

  return (
    <>
      {/* Hero */}
      <section className="relative bg-primary-dark py-20 lg:py-28">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1920&q=80')] bg-cover bg-center opacity-10"></div>
        <div className="container-custom relative">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-accent/10 px-4 py-2 text-sm font-medium text-accent">
              <FolderKanban className="h-4 w-4" />
              Nuestro portafolio
            </span>
            <h1 className="mt-6 text-4xl font-bold text-white sm:text-5xl lg:text-6xl">
              Proyectos
            </h1>
            <p className="mt-6 text-xl text-steel-300">
              Obras y proyectos realizados por las divisiones de Grupo Emprenor en el NOA: infraestructura, industria, salud y vivienda.
            </p>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="relative -mt-10 pb-16">
        <div className="container-custom">
          <div className="grid gap-4 sm:grid-cols-4">
            {[
              { value: '150+', label: 'Proyectos completados' },
              { value: '15+', label: 'Años de experiencia' },
              { value: '50+', label: 'Clientes satisfechos' },
              { value: '4', label: 'Provincias' },
            ].map((stat) => (
              <div key={stat.label} className="rounded-2xl border border-steel-200 bg-white p-6 text-center shadow-lg">
                <p className="text-3xl font-bold text-accent">{stat.value}</p>
                <p className="mt-1 text-sm text-steel-600">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects */}
      <section className="pb-20 lg:pb-28">
        <div className="container-custom">
          <div className="mb-10 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-2xl font-bold text-primary sm:text-3xl">Todos los proyectos</h2>
              <p className="mt-2 text-steel-600">
                Filtre por categoría para encontrar el proyecto que busca.
              </p>
            </div>
            <Link
              href="/contacto"
              className="inline-flex items-center gap-2 rounded-xl bg-accent px-6 py-3 font-semibold text-white shadow-lg shadow-accent/20 transition hover:bg-accent-dark"
            >
              Solicitar proyecto
              <ArrowRight className="h-5 w-5" />
            </Link>
          </div>
          <ProjectGallery projects={projects} columns={3} />
        </div>
      </section>

      {/* CTA */}
      <section className="bg-primary py-20">
        <div className="container-custom text-center">
          <h2 className="text-3xl font-bold text-white sm:text-4xl">
            ¿Tiene un proyecto en mente?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-steel-300">
            Nuestro equipo está listo para asesorarlo. Consulte sin compromiso o calcule un presupuesto orientativo.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/contacto"
              className="inline-flex items-center gap-2 rounded-xl bg-accent px-8 py-4 font-semibold text-white shadow-lg shadow-accent/30 transition hover:bg-accent-light"
            >
              Consultar proyecto
              <ArrowRight className="h-5 w-5" />
            </Link>
            <Link
              href="/calculadora"
              className="inline-flex items-center gap-2 rounded-xl border border-white/20 px-8 py-4 font-semibold text-white transition hover:bg-white/10"
            >
              Calcular presupuesto
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
