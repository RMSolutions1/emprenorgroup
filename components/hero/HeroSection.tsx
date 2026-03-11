'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, Play, Award, Shield, CheckCircle } from 'lucide-react';

interface HeroSectionProps {
  title: string;
  titleHighlight?: string;
  subtitle?: string;
  imageSrc?: string;
  imageAlt?: string;
  ctaText?: string;
  ctaHref?: string;
  secondaryCtaText?: string;
  secondaryCtaHref?: string;
  badge?: string;
  certifications?: string[];
  showStats?: boolean;
}

const STATS = [
  { value: '15+', label: 'Años de experiencia' },
  { value: '500+', label: 'Proyectos completados' },
  { value: '98%', label: 'Clientes satisfechos' },
  { value: '50+', label: 'Profesionales' },
];

const CERTIFICATIONS = ['ISO 9001', 'ISO 14001', 'ISO 45001'];

export function HeroSection({
  title,
  titleHighlight,
  subtitle,
  imageSrc = 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1920&q=80',
  imageAlt = 'Proyecto de construccion',
  ctaText = 'Ver Proyectos',
  ctaHref = '/proyectos',
  secondaryCtaText = 'Solicitar cotización',
  secondaryCtaHref = '/contacto',
  badge = 'Desde 2009 — Más de 15 años de excelencia',
  certifications = CERTIFICATIONS,
  showStats = true,
}: HeroSectionProps) {
  return (
    <section className="relative min-h-screen overflow-hidden bg-primary">
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src={imageSrc}
          alt={imageAlt}
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-primary/95 via-primary/85 to-primary-light/80" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-accent/10 via-transparent to-transparent" />
      </div>

      {/* Content */}
      <div className="container-custom relative z-10 flex min-h-screen flex-col justify-center py-20 lg:py-32">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Left Column - Text */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-white"
          >
            {/* Badge */}
            {badge && (
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
                className="mb-6 inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-4 py-2 text-sm font-medium text-accent-light backdrop-blur-sm"
              >
                <Award className="h-4 w-4" />
                {badge}
              </motion.div>
            )}

            {/* Title */}
            <h1 className="heading-1 text-white">
              {titleHighlight != null && titleHighlight !== '' ? (
                <>
                  <span className="block">{title}</span>
                  <span className="mt-2 block text-accent-light">{titleHighlight}</span>
                </>
              ) : title ? (
                <span className="block">{title}</span>
              ) : (
                <>
                  <span className="block">Construimos el futuro</span>
                  <span className="mt-2 block text-accent-light">de Argentina</span>
                </>
              )}
            </h1>

            {/* Subtitle */}
            {subtitle && (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="mt-6 max-w-xl text-lg leading-relaxed text-steel-300 sm:text-xl"
              >
                {subtitle}
              </motion.p>
            )}

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="mt-10 flex flex-wrap gap-4"
            >
              <Link
                href={ctaHref}
                className="group inline-flex items-center gap-2 rounded-lg bg-accent px-6 py-3.5 font-semibold text-white shadow-lg shadow-accent/25 transition-all hover:bg-accent-light hover:shadow-accent/40"
              >
                {ctaText}
                <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                href={secondaryCtaHref}
                className="inline-flex items-center gap-2 rounded-lg border-2 border-white/20 bg-white/5 px-6 py-3.5 font-semibold text-white backdrop-blur-sm transition-all hover:border-white/40 hover:bg-white/10"
              >
                {secondaryCtaText}
              </Link>
            </motion.div>
          </motion.div>

          {/* Right Column - Stats Card */}
          {showStats && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5, duration: 0.5 }}
              className="relative hidden lg:block"
            >
              <div className="rounded-2xl border border-white/10 bg-white/5 p-8 backdrop-blur-md">
                <h3 className="mb-6 text-lg font-semibold text-white">Nuestros números</h3>
                <div className="grid grid-cols-2 gap-6">
                  {STATS.map((stat, i) => (
                    <motion.div
                      key={stat.label}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.6 + i * 0.1 }}
                      className="text-center"
                    >
                      <div className="text-4xl font-bold text-accent-light">{stat.value}</div>
                      <div className="mt-1 text-sm text-steel-400">{stat.label}</div>
                    </motion.div>
                  ))}
                </div>

                {/* Certifications */}
                {certifications.length > 0 && (
                  <div className="mt-8 border-t border-white/10 pt-6">
                    <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-steel-400">
                      Certificaciones
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {certifications.map((cert) => (
                        <span
                          key={cert}
                          className="inline-flex items-center gap-1.5 rounded-full border border-accent/30 bg-accent/10 px-3 py-1.5 text-xs font-semibold text-accent-light"
                        >
                          <Shield className="h-3 w-3" />
                          {cert}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Decorative Elements */}
              <div className="absolute -right-4 -top-4 h-24 w-24 rounded-full bg-accent/20 blur-3xl" />
              <div className="absolute -bottom-4 -left-4 h-32 w-32 rounded-full bg-accent-light/10 blur-3xl" />
            </motion.div>
          )}
        </div>

        {/* Bottom Discovery Link */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 lg:flex"
        >
          <span className="text-xs font-medium uppercase tracking-widest text-steel-400">
            Descubrir
          </span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="h-6 w-4 rounded-full border-2 border-steel-500"
          >
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="mx-auto mt-1 h-1.5 w-1.5 rounded-full bg-accent-light"
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
