'use client';

import { motion } from 'framer-motion';
import { Quote, Star } from 'lucide-react';

export interface Testimonial {
  quote: string;
  author: string;
  role: string;
  company?: string;
  avatar?: string;
  rating?: number;
}

interface TestimonialSectionProps {
  testimonials: Testimonial[];
  title?: string;
  subtitle?: string;
}

export function TestimonialSection({
  testimonials,
  title = 'Lo Que Dicen Nuestros Clientes',
  subtitle = 'La confianza de nuestros clientes es nuestro mayor logro.',
}: TestimonialSectionProps) {
  return (
    <section className="section-padding bg-steel-50">
      <div className="container-custom">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto max-w-2xl text-center"
        >
          <h2 className="heading-2 text-primary">{title}</h2>
          {subtitle && <p className="mt-4 text-lg text-steel-600">{subtitle}</p>}
        </motion.div>

        {/* Testimonials Grid */}
        <div className="mx-auto mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((t, i) => (
            <motion.blockquote
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group relative rounded-2xl border border-steel-200 bg-white p-8 shadow-sm transition-all duration-300 hover:shadow-xl"
            >
              {/* Quote Icon */}
              <div className="absolute -top-4 left-6">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-accent to-accent-light shadow-lg">
                  <Quote className="h-5 w-5 text-white" />
                </div>
              </div>

              {/* Rating Stars */}
              {t.rating && (
                <div className="mb-4 flex gap-1">
                  {[...Array(5)].map((_, si) => (
                    <Star
                      key={si}
                      className={`h-4 w-4 ${
                        si < t.rating!
                          ? 'fill-accent-gold text-accent-gold'
                          : 'fill-steel-200 text-steel-200'
                      }`}
                    />
                  ))}
                </div>
              )}

              {/* Quote Text */}
              <p className="mt-4 text-steel-700 leading-relaxed">
                &ldquo;{t.quote}&rdquo;
              </p>

              {/* Author */}
              <footer className="mt-6 flex items-center gap-4">
                {/* Avatar */}
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-primary to-primary-light text-lg font-bold text-white">
                  {t.author
                    .split(' ')
                    .map((n) => n[0])
                    .join('')
                    .slice(0, 2)}
                </div>
                <div>
                  <cite className="not-italic font-semibold text-primary">
                    {t.author}
                  </cite>
                  <p className="text-sm text-steel-500">
                    {t.role}
                    {t.company && (
                      <span className="text-steel-400"> - {t.company}</span>
                    )}
                  </p>
                </div>
              </footer>
            </motion.blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
