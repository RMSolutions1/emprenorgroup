'use client';

import { HeroSection } from '@/components/hero/HeroSection';
import { ServiceCards } from '@/components/services/ServiceCards';
import type { ServiceCardItem } from '@/components/services/ServiceCards';
import { ProjectGallery } from '@/components/projects/ProjectGallery';
import type { ProjectItem } from '@/components/projects/ProjectGallery';
import { CTASection } from '@/components/cta/CTASection';
import { TestimonialSection } from '@/components/testimonials/TestimonialSection';
import { FAQSection } from '@/components/faq/FAQSection';
import { InfoCard } from '@/components/cards/InfoCard';
import {
  STATS,
  SECTORS,
  ADVANTAGES,
  WORK_PROCESS,
  TESTIMONIALS_HOME,
} from '@/lib/home-data';
import { FAQ_ITEMS } from '@/lib/faq-data';
import { SITE_CONFIG } from '@/lib/constants';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  ArrowRight,
  CheckCircle,
  Shield,
  Award,
  Users,
  ClipboardList,
  FileText,
  HardHat,
  Package,
  type LucideIcon,
} from 'lucide-react';
import { useState } from 'react';

const PROCESS_ICONS: Record<string, LucideIcon> = {
  clipboard: ClipboardList,
  filetext: FileText,
  hardhat: HardHat,
  checkcircle: CheckCircle,
  package: Package,
};

const CLIENT_LOGOS = [
  'Gobierno de Salta',
  'YPF',
  'Pan American Energy',
  'ENARGAS',
  'Ledesma',
  'Aluar',
];

interface HomePageContentProps {
  services?: ServiceCardItem[] | null;
  featuredProjects: ProjectItem[];
  faqItems?: { question: string; answer: string }[] | null;
  clientLogos?: { name: string; logo_url: string | null }[] | null;
}

export function HomePageContent({ services, featuredProjects, faqItems, clientLogos }: HomePageContentProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Form submission logic here
  };

  return (
    <>
      {/* Hero Section */}
      <HeroSection
        title="Construimos el futuro"
        titleHighlight="de Argentina"
        subtitle="Especialistas en construcción civil, instalaciones eléctricas e infraestructura industrial. Calidad certificada y compromiso con cada proyecto."
        ctaText="Ver proyectos"
        ctaHref="/proyectos"
        secondaryCtaText="Solicitar cotización"
        secondaryCtaHref="/contacto"
        badge="Desde 2009 — Más de 15 años de excelencia"
      />

      {/* Services Section */}
      <section id="servicios" className="section-padding bg-white">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mx-auto max-w-3xl text-center"
          >
            <span className="inline-block rounded-full bg-accent/10 px-4 py-1.5 text-sm font-semibold text-accent">
              Nuestros servicios
            </span>
            <h2 className="heading-2 mt-4 text-primary">
              Soluciones integrales de construcción
            </h2>
            <p className="mt-4 text-lg text-steel-600">
              Desde el diseño hasta la entrega final: equipos especializados en cada área y un solo interlocutor de confianza en el NOA.
            </p>
          </motion.div>

          <div className="mt-16">
            <ServiceCards services={services ?? undefined} />
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-12 flex flex-wrap justify-center gap-4"
          >
            <Link
              href="/servicios"
              className="inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 font-semibold text-white transition-colors hover:bg-primary-light"
            >
              Explorar todos los servicios
              <ArrowRight className="h-5 w-5" />
            </Link>
            <Link
              href="/calculadora"
              className="inline-flex items-center gap-2 rounded-lg border-2 border-primary px-6 py-3 font-semibold text-primary transition-colors hover:bg-primary hover:text-white"
            >
              Calcular presupuesto
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="proyectos" className="section-padding bg-steel-50">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mx-auto max-w-3xl text-center"
          >
            <h2 className="heading-2 text-primary">Proyectos que Transforman</h2>
            <p className="mt-4 text-lg text-steel-600">
              Obras de infraestructura y construcción que marcan la región: hospitales, industrias, viviendas y servicios.
            </p>
          </motion.div>

          <div className="mt-12">
            <ProjectGallery projects={featuredProjects} showFilters={true} />
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="mt-12 text-center"
          >
            <Link
              href="/proyectos"
              className="inline-flex items-center gap-2 rounded-lg bg-accent px-6 py-3 font-semibold text-white transition-colors hover:bg-accent-dark"
            >
              Ver todos los proyectos
              <ArrowRight className="h-5 w-5" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="bg-primary py-16">
        <div className="container-custom">
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            {STATS.map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center"
              >
                <div className="text-4xl font-bold text-accent-light md:text-5xl">
                  {s.value}
                </div>
                <div className="mt-2 text-sm text-steel-400">{s.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid items-center gap-16 lg:grid-cols-2">
            {/* Left Column */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="inline-block rounded-full bg-accent/10 px-4 py-1.5 text-sm font-semibold text-accent">
                Por qué elegirnos
              </span>
              <h2 className="heading-2 mt-4 text-primary">
                Experiencia que construye confianza
              </h2>
              <p className="mt-4 text-lg text-steel-600">
                Empresa argentina con más de 15 años de trayectoria en el NOA, especializada en soluciones integrales de construcción para el sector público y privado.
              </p>

              <ul className="mt-8 space-y-4">
                {[
                  'Obras públicas y privadas',
                  'Atención personalizada',
                  'Presupuestos competitivos',
                  'Garantía de calidad',
                ].map((item, i) => (
                  <motion.li
                    key={item}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="flex items-center gap-3"
                  >
                    <CheckCircle className="h-5 w-5 text-accent" />
                    <span className="text-steel-700">{item}</span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>

            {/* Right Column - Feature Cards */}
            <div className="grid gap-6 sm:grid-cols-2">
              {[
                {
                  icon: Award,
                  title: 'Experiencia comprobada',
                  desc: 'Más de 15 años liderando proyectos de infraestructura compleja en la región.',
                },
                {
                  icon: Users,
                  title: 'Equipo profesional',
                  desc: 'Ingenieros, arquitectos y técnicos certificados en todas las áreas de construcción.',
                },
                {
                  icon: Shield,
                  title: 'Certificaciones ISO',
                  desc: 'Cumplimiento de normativas de calidad, seguridad y medio ambiente.',
                },
                {
                  icon: HardHat,
                  title: 'Tecnología moderna',
                  desc: 'Maquinaria de última generación y metodologías constructivas probadas.',
                },
              ].map((card, i) => (
                <motion.div
                  key={card.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="rounded-2xl border border-steel-200 bg-white p-6 shadow-sm transition-all duration-300 hover:shadow-lg"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-primary-light">
                    <card.icon className="h-6 w-6 text-accent" />
                  </div>
                  <h3 className="mt-4 font-bold text-primary">{card.title}</h3>
                  <p className="mt-2 text-sm text-steel-600">{card.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Work Process Section */}
      <section className="section-padding bg-steel-50">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mx-auto max-w-3xl text-center"
          >
            <h2 className="heading-2 text-primary">Nuestro Proceso de Trabajo</h2>
            <p className="mt-4 text-lg text-steel-600">
              Metodología probada que garantiza resultados en cada etapa de su proyecto.
            </p>
          </motion.div>

          <div className="mt-16 grid gap-6 md:grid-cols-3 lg:grid-cols-5">
            {WORK_PROCESS.map((p, i) => {
              const ProcessIcon =
                'iconName' in p && p.iconName ? PROCESS_ICONS[p.iconName] : null;
              return (
                <motion.div
                  key={p.step}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="relative rounded-2xl border border-steel-200 bg-white p-6 shadow-sm"
                >
                  {/* Step Number */}
                  <div className="absolute -top-4 left-6">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-accent to-accent-light text-sm font-bold text-white shadow-lg">
                      {p.step}
                    </span>
                  </div>

                  <div className="mt-4">
                    {ProcessIcon && (
                      <ProcessIcon className="mb-3 h-6 w-6 text-accent" />
                    )}
                    <h3 className="font-bold text-primary">{p.title}</h3>
                    <p className="mt-2 text-sm text-steel-600">{p.description}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <TestimonialSection
        testimonials={TESTIMONIALS_HOME.map((t) => ({ ...t, rating: 5 }))}
        title="Lo que dicen nuestros clientes"
        subtitle="La confianza de quienes nos eligen es nuestro mayor logro."
      />

      {/* Certifications Section */}
      <section className="border-y border-steel-200 bg-white py-16">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h2 className="heading-3 text-primary">
              Certificaciones y cumplimiento
            </h2>
            <p className="mt-2 text-steel-600">
              Comprometidos con estándares de calidad, seguridad y medio ambiente.
            </p>
          </motion.div>

          <div className="mt-10 flex flex-wrap justify-center gap-6">
            {['ISO 9001', 'ISO 14001', 'ISO 45001', 'RIGI', 'AEA'].map(
              (cert, i) => (
                <motion.div
                  key={cert}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex h-20 w-32 items-center justify-center rounded-xl border border-steel-200 bg-steel-50 font-bold text-steel-600"
                >
                  {cert}
                </motion.div>
              )
            )}
          </div>
        </div>
      </section>

      {/* Clients Section */}
      <section className="bg-steel-50 py-16">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h2 className="heading-3 text-primary">Clientes que confían en nosotros</h2>
            <p className="mt-2 text-steel-600">
              Colaboramos con organismos públicos y empresas líderes del NOA.
            </p>
          </motion.div>

          <div className="mt-10 flex flex-wrap justify-center gap-8">
            {(clientLogos && clientLogos.length > 0 ? clientLogos : CLIENT_LOGOS.map((name) => ({ name, logo_url: null }))).map((item, i) => (
              <motion.div
                key={item.name + i}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex h-16 min-w-[120px] items-center justify-center rounded-lg bg-white px-6 shadow-sm"
              >
                {item.logo_url ? (
                  <img src={item.logo_url} alt={item.name} className="max-h-12 w-auto max-w-[140px] object-contain" />
                ) : (
                  <span className="text-sm font-semibold text-steel-500">{item.name}</span>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contacto" className="section-padding bg-primary">
        <div className="container-custom">
          <div className="grid gap-12 lg:grid-cols-2">
            {/* Left Column - Info */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-white"
            >
              <span className="inline-block rounded-full bg-accent/20 px-4 py-1.5 text-sm font-semibold text-accent-light">
                Contáctenos
              </span>
              <h2 className="heading-2 mt-4 text-white">
                Hagamos realidad su proyecto
              </h2>
              <p className="mt-4 text-lg text-steel-300">
                Cuéntenos su idea: presupuesto sin compromiso y respuesta en menos de 24 horas hábiles.
              </p>

              <div className="mt-10 space-y-6">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-accent/20">
                    <Phone className="h-5 w-5 text-accent-light" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-white">Teléfono</h4>
                    <a
                      href={`tel:${SITE_CONFIG.phoneRaw}`}
                      className="text-steel-300 hover:text-accent-light"
                    >
                      {SITE_CONFIG.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-accent/20">
                    <Mail className="h-5 w-5 text-accent-light" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-white">Email</h4>
                    <a
                      href={`mailto:${SITE_CONFIG.email}`}
                      className="text-steel-300 hover:text-accent-light"
                    >
                      {SITE_CONFIG.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-accent/20">
                    <MapPin className="h-5 w-5 text-accent-light" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-white">Oficina</h4>
                    <p className="text-steel-300">{SITE_CONFIG.address}</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-accent/20">
                    <Clock className="h-5 w-5 text-accent-light" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-white">Horario</h4>
                    <p className="text-steel-300">{SITE_CONFIG.schedule}</p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Right Column - Form */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="rounded-2xl border border-white/10 bg-white/5 p-8 backdrop-blur-md"
            >
              <h3 className="text-xl font-bold text-white">
                Solicite una Cotizacion
              </h3>
              <p className="mt-2 text-sm text-steel-400">
                Complete el formulario y le responderemos a la brevedad.
              </p>

              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-steel-300">
                    Nombre Completo
                  </label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-white placeholder-steel-500 focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
                    placeholder="Su nombre"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-sm font-medium text-steel-300">
                    Email
                  </label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-white placeholder-steel-500 focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
                    placeholder="correo@ejemplo.com"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-sm font-medium text-steel-300">
                    Teléfono
                  </label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) =>
                      setFormData({ ...formData, phone: e.target.value })
                    }
                    className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-white placeholder-steel-500 focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
                    placeholder="+54 9 11 1234-5678"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-sm font-medium text-steel-300">
                    Cuentenos sobre su proyecto
                  </label>
                  <textarea
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    rows={4}
                    className="w-full resize-none rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-white placeholder-steel-500 focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
                    placeholder="Describa brevemente su proyecto..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full rounded-lg bg-accent py-3.5 font-semibold text-white transition-colors hover:bg-accent-light"
                >
                  Enviar Consulta
                </button>

                <p className="text-center text-xs text-steel-500">
                  Al enviar acepta nuestra política de privacidad.
                </p>
              </form>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <FAQSection items={faqItems && faqItems.length > 0 ? faqItems : FAQ_ITEMS} />

      {/* Floating WhatsApp Button */}
      <a
        href={SITE_CONFIG.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-green-500 text-white shadow-lg transition-transform hover:scale-110"
        aria-label="Chatea con nosotros en WhatsApp"
      >
        <svg className="h-7 w-7" fill="currentColor" viewBox="0 0 24 24">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
        </svg>
      </a>
    </>
  );
}
