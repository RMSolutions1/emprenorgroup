'use client';

import { useState } from 'react';
import { Mail, Phone, MapPin, MessageCircle, Clock, Building2, Send, CheckCircle2 } from 'lucide-react';
import { useSiteConfig, useOffices } from '@/lib/site-config-context';

export default function ContactoPage() {
  const config = useSiteConfig();
  const offices = useOffices();
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError('');
    setLoading(true);
    const form = e.currentTarget;
    const data = {
      name: (form.querySelector('[name="name"]') as HTMLInputElement).value.trim(),
      email: (form.querySelector('[name="email"]') as HTMLInputElement).value.trim(),
      phone: (form.querySelector('[name="phone"]') as HTMLInputElement)?.value?.trim() || '',
      message: (form.querySelector('[name="message"]') as HTMLTextAreaElement).value.trim(),
    };
    try {
      const res = await fetch('/api/contacts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      const json = await res.json();
      if (!res.ok) {
        setError(json.error || 'Error al enviar.');
        return;
      }
      setSent(true);
    } catch {
      setError('Error de conexión. Intente más tarde.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      {/* Hero */}
      <section className="relative bg-primary-dark py-20 lg:py-28">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1920&q=80')] bg-cover bg-center opacity-10"></div>
        <div className="container-custom relative">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-accent/10 px-4 py-2 text-sm font-medium text-accent">
              <MessageCircle className="h-4 w-4" />
              Estamos para ayudarte
            </span>
            <h1 className="mt-6 text-4xl font-bold text-white sm:text-5xl lg:text-6xl">
              Contáctanos
            </h1>
            <p className="mt-6 text-xl text-steel-300">
              Estamos para escucharlo. Complete el formulario o contáctenos por teléfono o WhatsApp; respondemos en menos de 24 horas hábiles.
            </p>
          </div>
        </div>
      </section>

      {/* Contact info cards */}
      <section className="relative -mt-10 pb-16">
        <div className="container-custom">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <a
              href={`tel:${(config.phoneRaw ?? config.phone ?? '').replace(/\s/g, '')}`}
              className="flex items-center gap-4 rounded-2xl border border-steel-200 bg-white p-6 shadow-lg transition hover:border-accent hover:shadow-xl"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-accent/10">
                <Phone className="h-6 w-6 text-accent" />
              </div>
              <div>
                <p className="text-sm text-steel-500">Teléfono</p>
                <p className="font-semibold text-primary">{config.phone ?? ''}</p>
              </div>
            </a>
            <a
              href={`mailto:${config.email ?? ''}`}
              className="flex items-center gap-4 rounded-2xl border border-steel-200 bg-white p-6 shadow-lg transition hover:border-accent hover:shadow-xl"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-accent/10">
                <Mail className="h-6 w-6 text-accent" />
              </div>
              <div>
                <p className="text-sm text-steel-500">Email</p>
                <p className="font-semibold text-primary">{config.email ?? ''}</p>
              </div>
            </a>
            <a
              href={config.whatsappUrl ?? '#'}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 rounded-2xl border border-steel-200 bg-white p-6 shadow-lg transition hover:border-green-500 hover:shadow-xl"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-green-500/10">
                <MessageCircle className="h-6 w-6 text-green-600" />
              </div>
              <div>
                <p className="text-sm text-steel-500">WhatsApp</p>
                <p className="font-semibold text-primary">Chat directo</p>
              </div>
            </a>
            <div className="flex items-center gap-4 rounded-2xl border border-steel-200 bg-white p-6 shadow-lg">
              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-accent/10">
                <Clock className="h-6 w-6 text-accent" />
              </div>
              <div>
                <p className="text-sm text-steel-500">Horario</p>
                <p className="font-semibold text-primary">{config.schedule ?? ''}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Form and map */}
      <section className="pb-20 lg:pb-28">
        <div className="container-custom">
          <div className="grid gap-12 lg:grid-cols-2">
            {/* Form */}
            <div className="rounded-2xl border border-steel-200 bg-white p-8 shadow-lg lg:p-10">
              <div className="mb-8">
                <h2 className="text-2xl font-bold text-primary">Envíenos su consulta</h2>
                <p className="mt-2 text-steel-600">
                  Respondemos en menos de 24 horas hábiles.
                </p>
              </div>

              {sent ? (
                <div className="flex flex-col items-center py-12 text-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
                    <CheckCircle2 className="h-8 w-8 text-green-600" />
                  </div>
                  <h3 className="mt-6 text-xl font-semibold text-primary">Mensaje enviado</h3>
                  <p className="mt-2 text-steel-600">
                    Gracias por contactarnos. Nos comunicaremos a la brevedad.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  {error && (
                    <div className="rounded-xl bg-red-50 border border-red-200 px-4 py-3">
                      <p className="text-sm text-red-800">{error}</p>
                    </div>
                  )}
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-primary">
                        Nombre completo *
                      </label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        required
                        className="mt-2 w-full rounded-xl border border-steel-300 px-4 py-3 transition focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
                        placeholder="Juan Perez"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-primary">
                        Email *
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        className="mt-2 w-full rounded-xl border border-steel-300 px-4 py-3 transition focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
                        placeholder="juan@ejemplo.com"
                      />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-primary">
                      Teléfono
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      className="mt-2 w-full rounded-xl border border-steel-300 px-4 py-3 transition focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
                      placeholder="+54 387 123 4567"
                    />
                  </div>
                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-primary">
                      Mensaje *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={5}
                      required
                      className="mt-2 w-full rounded-xl border border-steel-300 px-4 py-3 transition focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
                      placeholder="Contanos sobre tu proyecto..."
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={loading}
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-accent px-6 py-4 font-semibold text-white shadow-lg shadow-accent/20 transition hover:bg-accent-dark disabled:opacity-60"
                  >
                    {loading ? (
                      <>
                        <svg className="h-5 w-5 animate-spin" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                        </svg>
                        Enviando...
                      </>
                    ) : (
                      <>
                        <Send className="h-5 w-5" />
                        Enviar mensaje
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>

            {/* Map and offices */}
            <div className="space-y-6">
              <div className="overflow-hidden rounded-2xl border border-steel-200 shadow-lg">
                <iframe
                  title="EMPRENOR - Ituzaingo 920, Salta Capital"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3639.478763992!2d-65.4097!3d-24.7886!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x941bc3b2512f063f%3A0x1e2f71e257965f60!2sItuzaing%C3%B3%20920%2C%20Salta!5e0!3m2!1ses!2sar!4v1630000000000!5m2!1ses!2sar"
                  width="100%"
                  height="300"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full"
                />
              </div>

              <div className="rounded-2xl border border-steel-200 bg-white p-6 shadow-lg">
                <h3 className="flex items-center gap-2 text-lg font-semibold text-primary">
                  <Building2 className="h-5 w-5 text-accent" />
                  Nuestras oficinas
                </h3>
                <div className="mt-4 grid gap-4">
                  {offices.slice(0, 3).map((office) => (
                    <div key={office.city} className="flex items-start gap-3 rounded-xl bg-steel-50 p-4">
                      <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
                      <div>
                        <p className="font-medium text-primary">{office.city}</p>
                        <p className="text-sm text-steel-600">{office.address}</p>
                        {office.phone && (
                          <a
                            href={`tel:${office.phone.replace(/\s/g, '')}`}
                            className="mt-1 inline-block text-sm font-medium text-accent hover:underline"
                          >
                            {office.phone}
                          </a>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
