'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  Building2,
  Cog,
  Snowflake,
  Home,
  Wrench,
  Zap,
  ArrowRight,
  type LucideIcon,
} from 'lucide-react';
import { SERVICIOS } from '@/lib/constants';
import { getDivisionImage } from '@/lib/service-assets';

export type ServiceCardItem = {
  slug: string;
  title: string;
  shortTitle?: string;
  description: string;
  icon?: string;
  tags?: string[];
};

interface ServiceCardsProps {
  services?: ServiceCardItem[] | null;
  variant?: 'default' | 'compact';
}

const iconMap: Record<string, LucideIcon> = {
  building: Building2,
  engineering: Cog,
  snowflake: Snowflake,
  home: Home,
  wrench: Wrench,
  zap: Zap,
};

const tagsByService: Record<string, string[]> = {
  'arquitectura-construccion': ['Edificios', 'Viviendas', 'Locales comerciales'],
  ingenieria: ['Estructuras', 'Supervision', 'Calculo'],
  refrigeracion: ['HVAC', 'VRV', 'Mantenimiento'],
  viviendas: ['Modulares', 'Prefabricadas', 'Llave en mano'],
  'solucion-integral': ['Preventivo', 'Correctivo', '24/7'],
  'soluciones-electricas': ['Media tension', 'Subestaciones', 'Tableros'],
};

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
};

export function ServiceCards({ services, variant = 'default' }: ServiceCardsProps = {}) {
  const list =
    services && services.length > 0
      ? services.map((s) => ({
          slug: s.slug,
          title: s.title,
          shortTitle: s.shortTitle,
          description: s.description || '',
          icon: s.icon || 'building',
          tags: s.tags || tagsByService[s.slug] || [],
        }))
      : SERVICIOS.map((s) => ({
          ...s,
          tags: tagsByService[s.slug] || [],
        }));

  return (
    <motion.div
      variants={container}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '-50px' }}
      className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
    >
      {list.map((s) => {
        const Icon = iconMap[s.icon] ?? Building2;
        const divisionImage = getDivisionImage(s.slug);

        return (
          <motion.div key={s.slug} variants={item}>
            <Link
              href={`/${s.slug}`}
              className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-steel-200 bg-white shadow-sm transition-all duration-300 hover:border-accent/30 hover:shadow-xl hover:shadow-accent/5"
            >
              {/* Image Header */}
              {divisionImage && (
                <div className="relative h-48 w-full overflow-hidden bg-steel-100">
                  <Image
                    src={divisionImage.src}
                    alt={divisionImage.alt}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/60 via-transparent to-transparent" />
                  
                  {/* Icon Badge */}
                  <div className="absolute right-4 top-4 flex h-12 w-12 items-center justify-center rounded-xl bg-white/95 text-primary shadow-lg backdrop-blur-sm transition-transform group-hover:scale-110">
                    <Icon className="h-6 w-6" />
                  </div>

                  {/* Category Label */}
                  <div className="absolute bottom-4 left-4">
                    <span className="rounded-full bg-accent/90 px-3 py-1 text-xs font-semibold text-white backdrop-blur-sm">
                      {s.shortTitle || s.title}
                    </span>
                  </div>
                </div>
              )}

              {/* Content */}
              <div className="flex flex-1 flex-col p-6">
                {!divisionImage && (
                  <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-primary-light text-accent">
                    <Icon className="h-7 w-7" />
                  </div>
                )}

                <h3 className="text-lg font-bold text-primary transition-colors group-hover:text-accent">
                  {s.title}
                </h3>
                
                <p className="mt-2 flex-1 text-sm leading-relaxed text-steel-600">
                  {s.description}
                </p>

                {/* Tags */}
                {s.tags && s.tags.length > 0 && (
                  <div className="mt-4 flex flex-wrap gap-2">
                    {s.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-steel-100 px-2.5 py-1 text-xs font-medium text-steel-600"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}

                {/* Link */}
                <div className="mt-4 flex items-center gap-2 text-sm font-semibold text-accent transition-colors group-hover:text-accent-dark">
                  Ver mas detalles
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </div>
              </div>
            </Link>
          </motion.div>
        );
      })}
    </motion.div>
  );
}
