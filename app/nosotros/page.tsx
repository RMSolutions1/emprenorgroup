import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { ImageGallery } from '@/components/gallery/ImageGallery';
import {
  GRUPO_EMPRENOR_SECTORES,
  GRUPO_EMPRENOR_EQUIPO,
  GRUPO_EMPRENOR_CERTIFICACIONES,
  GRUPO_EMPRENOR_IMAGENES,
} from '@/lib/grupo-emprenor-data';
import { getPublicSiteConfig, getPublicOffices } from '@/lib/public-data';
import { 
  Users, 
  Target, 
  Award, 
  Heart, 
  Eye, 
  CheckCircle2, 
  Building2, 
  MapPin, 
  Phone,
  ArrowRight,
  Shield
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'Nosotros | EMPRENOR',
  description:
    'Más de 15 años construyendo confianza en el NOA. Conozca nuestra historia, equipo, certificaciones y sedes en Salta, Tucumán y CABA.',
};

const values = [
  { icon: Eye, title: 'Visión', description: 'Ser referentes en soluciones integrales de ingeniería y construcción en la región.' },
  { icon: Heart, title: 'Compromiso', description: 'Cumplimiento, transparencia y trato profesional en cada proyecto.' },
  { icon: Award, title: 'Excelencia', description: 'Calidad técnica y mejora continua en procesos y resultados.' },
  { icon: Users, title: 'Equipo', description: 'Profesionales especializados y trabajo en equipo con el cliente.' },
];

export default async function NosotrosPage() {
  const [config, offices] = await Promise.all([
    getPublicSiteConfig().catch(() => ({} as Record<string, string>)),
    getPublicOffices().catch(() => []),
  ]);
  const cfg = config as Record<string, string>;
  const siteName = cfg.name ?? 'EMPRENOR';
  const siteDescription = cfg.description ?? '';
  const legalName = cfg.legalName ?? '';
  const officesList = offices.length > 0 ? offices : [
    { id: 1, city: 'Salta Capital', address: 'Ituzaingó 920', zip: 'CP 4400', phone: '+54 9 11 2758-6521', order_index: 0 },
    { id: 2, city: 'Tartagal, Salta', address: 'Ituzaingó 1279', zip: 'CP 4560', phone: '+54 9 11 2758-6521', order_index: 1 },
  ];

  return (
    <>
      {/* Hero */}
      <section className="relative bg-primary-dark py-20 lg:py-28">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=1920&q=80')] bg-cover bg-center opacity-10"></div>
        <div className="container-custom relative">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-accent/10 px-4 py-2 text-sm font-medium text-accent">
                <Building2 className="h-4 w-4" />
                Conocenos
              </span>
              <h1 className="mt-6 text-4xl font-bold text-white sm:text-5xl lg:text-6xl">
                Más de 15 años construyendo
                <span className="text-accent"> confianza</span>
              </h1>
              <p className="mt-6 text-xl text-steel-300">
                Líderes en construcción y servicios en Salta, Jujuy, Tucumán y Formosa. {siteDescription}
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  href="/contacto"
                  className="inline-flex items-center gap-2 rounded-xl bg-accent px-6 py-3.5 font-semibold text-white shadow-lg shadow-accent/20 transition hover:bg-accent-light"
                >
                  Contáctanos
                  <ArrowRight className="h-5 w-5" />
                </Link>
                <Link
                  href="/proyectos"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/20 px-6 py-3.5 font-semibold text-white transition hover:bg-white/10"
                >
                  Ver proyectos
                </Link>
              </div>
            </div>
            <div className="hidden lg:block">
              <div className="relative">
                <div className="absolute -left-4 -top-4 h-72 w-72 rounded-2xl bg-accent/20"></div>
                <Image
                  src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=600&h=400&fit=crop"
                  alt="Equipo EMPRENOR"
                  width={600}
                  height={400}
                  className="relative rounded-2xl object-cover shadow-2xl"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="relative -mt-10 pb-16">
        <div className="container-custom">
          <div className="grid gap-4 sm:grid-cols-4">
            {[
              { value: '15+', label: 'Años de experiencia' },
              { value: '150+', label: 'Proyectos completados' },
              { value: '6', label: 'Divisiones' },
              { value: '5', label: 'Oficinas' },
            ].map((stat) => (
              <div key={stat.label} className="rounded-2xl border border-steel-200 bg-white p-6 text-center shadow-lg">
                <p className="text-3xl font-bold text-accent">{stat.value}</p>
                <p className="mt-1 text-sm text-steel-600">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Historia y Mision */}
      <section className="pb-20 lg:pb-28">
        <div className="container-custom">
          <div className="grid gap-12 lg:grid-cols-2">
            <div className="rounded-2xl border border-steel-200 bg-white p-8 shadow-lg lg:p-10">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-accent/10">
                <Target className="h-6 w-6 text-accent" />
              </div>
              <h2 className="text-2xl font-bold text-primary">Nuestra historia</h2>
              <p className="mt-4 text-steel-600 leading-relaxed">
                Con más de 15 años en el mercado de la construcción del NOA, nos consolidamos como empresa líder por nuestro compromiso con la calidad y la satisfacción del cliente. Nacidos de la experiencia en obra y el espíritu emprendedor, integramos múltiples divisiones técnicas.
              </p>
              <p className="mt-4 text-sm text-steel-500">
                Razón social: {legalName}
              </p>
            </div>
            <div className="rounded-2xl border border-steel-200 bg-white p-8 shadow-lg lg:p-10">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-accent/10">
                <Shield className="h-6 w-6 text-accent" />
              </div>
              <h2 className="text-2xl font-bold text-primary">Nuestra misión</h2>
              <p className="mt-4 text-steel-600 leading-relaxed">
                Construir sus proyectos con excelencia y profesionalismo. Brindamos soluciones de ingeniería, construcción y servicios asociados con altos estándares de calidad, cumpliendo plazos y presupuestos y generando valor para nuestros clientes.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Valores */}
      <section className="bg-steel-50 py-20 lg:py-28">
        <div className="container-custom">
          <div className="text-center">
            <span className="inline-flex items-center gap-2 rounded-full bg-accent/10 px-4 py-2 text-sm font-medium text-accent">
              Nuestros pilares
            </span>
            <h2 className="mt-4 text-3xl font-bold text-primary sm:text-4xl">Visión y valores</h2>
            <p className="mx-auto mt-4 max-w-2xl text-steel-600">
              Los principios que guían nuestro trabajo y nos distinguen en el mercado.
            </p>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value) => {
              const Icon = value.icon;
              return (
                <div key={value.title} className="rounded-2xl border border-steel-200 bg-white p-6 shadow-sm transition hover:shadow-lg">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent/10">
                    <Icon className="h-6 w-6 text-accent" />
                  </div>
                  <h3 className="mt-4 text-lg font-semibold text-primary">{value.title}</h3>
                  <p className="mt-2 text-sm text-steel-600">{value.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Equipo */}
      <section className="py-20 lg:py-28">
        <div className="container-custom">
          <div className="text-center">
            <span className="inline-flex items-center gap-2 rounded-full bg-accent/10 px-4 py-2 text-sm font-medium text-accent">
              <Users className="h-4 w-4" />
              Nuestro equipo
            </span>
            <h2 className="mt-4 text-3xl font-bold text-primary sm:text-4xl">Equipo profesional</h2>
            <p className="mx-auto mt-4 max-w-2xl text-steel-600">
              Cada división cuenta con profesionales especializados y metodologías probadas.
            </p>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {GRUPO_EMPRENOR_EQUIPO.map((e) => (
              <div key={e.name} className="rounded-2xl border border-steel-200 bg-white p-6 shadow-sm transition hover:border-accent hover:shadow-lg">
                <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-primary text-lg font-bold text-white">
                  {e.name.split(' ').map(n => n[0]).join('')}
                </div>
                <h3 className="text-lg font-semibold text-primary">{e.name}</h3>
                <p className="mt-1 text-sm text-accent">{e.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sectores */}
      <section className="bg-steel-50 py-20 lg:py-28">
        <div className="container-custom">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-primary sm:text-4xl">Sectores atendidos</h2>
            <p className="mx-auto mt-4 max-w-2xl text-steel-600">
              Industrial, comercial, residencial, agropecuario, salud, educación y obras públicas.
            </p>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {GRUPO_EMPRENOR_SECTORES.map((s) => (
              <div key={s.name} className="rounded-2xl bg-white p-6 shadow-sm">
                <h3 className="font-semibold text-primary">{s.name}</h3>
                <p className="mt-2 text-sm text-steel-600">{s.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certificaciones */}
      <section className="py-20 lg:py-28">
        <div className="container-custom">
          <div className="grid gap-12 lg:grid-cols-2">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-accent/10 px-4 py-2 text-sm font-medium text-accent">
                <Award className="h-4 w-4" />
                Certificaciones
              </span>
              <h2 className="mt-4 text-3xl font-bold text-primary sm:text-4xl">
                Certificaciones y habilitaciones
              </h2>
              <p className="mt-4 text-steel-600">
                Trabajamos con certificaciones vigentes y normativas aplicables en cada especialidad.
              </p>
            </div>
            <div className="space-y-3">
              {GRUPO_EMPRENOR_CERTIFICACIONES.map((c) => (
                <div key={c} className="flex items-start gap-3 rounded-xl bg-steel-50 p-4">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
                  <span className="text-steel-700">{c}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Oficinas */}
      <section className="bg-primary-dark py-20 lg:py-28">
        <div className="container-custom">
          <div className="text-center">
            <span className="inline-flex items-center gap-2 rounded-full bg-accent/10 px-4 py-2 text-sm font-medium text-accent">
              <MapPin className="h-4 w-4" />
              Ubicaciones
            </span>
            <h2 className="mt-4 text-3xl font-bold text-white sm:text-4xl">Nuestras oficinas</h2>
            <p className="mx-auto mt-4 max-w-2xl text-steel-400">
              Atención en Salta Capital, Tartagal, Campamento Vespucio, San Miguel de Tucumán y CABA.
            </p>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {officesList.map((o) => (
              <div key={o.city} className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur">
                <h3 className="text-lg font-semibold text-white">{o.city}</h3>
                <p className="mt-2 text-sm text-steel-400">{o.address}{o.zip ? `, ${o.zip}` : ''}</p>
                {o.phone && (
                <a 
                  href={`tel:${o.phone.replace(/\s/g, '')}`} 
                  className="mt-3 inline-flex items-center gap-2 text-sm font-medium text-accent hover:text-accent-light"
                >
                  <Phone className="h-4 w-4" />
                  {o.phone}
                </a>
              )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Galeria */}
      <section className="py-20 lg:py-28">
        <div className="container-custom">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-primary sm:text-4xl">Galeria</h2>
            <p className="mx-auto mt-4 max-w-2xl text-steel-600">
              Imágenes de nuestros proyectos y equipo de trabajo.
            </p>
          </div>
          <div className="mt-12">
            <ImageGallery images={GRUPO_EMPRENOR_IMAGENES} columns={4} />
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-accent py-20">
        <div className="container-custom flex flex-col items-center gap-8 text-center md:flex-row md:justify-between md:text-left">
          <div>
            <h2 className="text-3xl font-bold text-white sm:text-4xl">¿Listo para tu próximo proyecto?</h2>
            <p className="mt-2 text-lg text-white/80">
              Contáctanos y recibe una cotización sin compromiso.
            </p>
          </div>
          <Link 
            href="/contacto" 
            className="inline-flex items-center gap-2 rounded-xl bg-white px-8 py-4 font-semibold text-accent shadow-lg transition hover:bg-steel-100"
          >
            Contactar ahora
            <ArrowRight className="h-5 w-5" />
          </Link>
        </div>
      </section>
    </>
  );
}
