'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Ruler, Calendar } from 'lucide-react';

export interface ProjectItem {
  id: string;
  title: string;
  type: string;
  description: string;
  image: string;
  href?: string;
  category: string;
  location?: string;
  area?: string;
  year?: string;
}

interface ProjectGalleryProps {
  projects: ProjectItem[];
  columns?: 2 | 3 | 4;
  showFilters?: boolean;
}

const FILTER_OPTIONS = [
  { value: 'all', label: 'Todos' },
  { value: 'construccion', label: 'Construccion Civil' },
  { value: 'ingenieria', label: 'Instalaciones Electricas' },
  { value: 'viviendas', label: 'Infraestructura Industrial' },
];

export function ProjectGallery({
  projects,
  columns = 3,
  showFilters = true,
}: ProjectGalleryProps) {
  const [activeFilter, setActiveFilter] = useState('all');

  const filteredProjects =
    activeFilter === 'all'
      ? projects
      : projects.filter((p) => p.category.toLowerCase().includes(activeFilter));

  const gridClass =
    columns === 2
      ? 'grid-cols-1 md:grid-cols-2'
      : columns === 4
        ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4'
        : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3';

  return (
    <div>
      {/* Filters */}
      {showFilters && (
        <div className="mb-8 flex flex-wrap justify-center gap-2">
          {FILTER_OPTIONS.map((filter) => (
            <button
              key={filter.value}
              onClick={() => setActiveFilter(filter.value)}
              className={`rounded-full px-5 py-2.5 text-sm font-medium transition-all ${
                activeFilter === filter.value
                  ? 'bg-primary text-white shadow-lg'
                  : 'bg-steel-100 text-steel-600 hover:bg-steel-200'
              }`}
            >
              {filter.label}
            </button>
          ))}
        </div>
      )}

      {/* Projects Grid */}
      <motion.div layout className={`grid gap-6 ${gridClass}`}>
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project, i) => (
            <motion.article
              key={project.id}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3, delay: i * 0.05 }}
              className="group overflow-hidden rounded-2xl border border-steel-200 bg-white shadow-sm transition-all duration-300 hover:shadow-xl"
            >
              <Link href={project.href ?? '/proyectos'} className="block">
                {/* Image */}
                <div className="relative aspect-[4/3] overflow-hidden bg-steel-100">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/70 via-primary/20 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                  
                  {/* Category Badge */}
                  <span className="absolute left-4 top-4 rounded-full bg-accent/90 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur-sm">
                    {project.type}
                  </span>
                </div>

                {/* Content */}
                <div className="p-5">
                  <h3 className="text-lg font-bold text-primary transition-colors group-hover:text-accent">
                    {project.title}
                  </h3>
                  
                  <p className="mt-2 text-sm text-steel-600 line-clamp-2">
                    {project.description}
                  </p>

                  {/* Meta Info */}
                  <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-steel-500">
                    {project.location && (
                      <span className="flex items-center gap-1">
                        <MapPin className="h-3.5 w-3.5" />
                        {project.location}
                      </span>
                    )}
                    {project.area && (
                      <span className="flex items-center gap-1">
                        <Ruler className="h-3.5 w-3.5" />
                        {project.area}
                      </span>
                    )}
                    {project.year && (
                      <span className="flex items-center gap-1">
                        <Calendar className="h-3.5 w-3.5" />
                        {project.year}
                      </span>
                    )}
                  </div>
                </div>
              </Link>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
