'use client';

import { useState } from 'react';
import Link from 'next/link';

type CotizacionServiceProps = {
  slug: string;
  title: string;
  description: string;
  serviceOptions?: { value: string; label: string }[];
};

export function CotizacionService({
  slug,
  title,
  description,
  serviceOptions = [],
}: CotizacionServiceProps) {
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');
  const [sending, setSending] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError('');
    setSending(true);
    const form = e.currentTarget;
    const name = (form.querySelector<HTMLInputElement>('[name="name"]')?.value ?? '').trim();
    const email = (form.querySelector<HTMLInputElement>('[name="email"]')?.value ?? '').trim();
    const phone = (form.querySelector<HTMLInputElement>('[name="phone"]')?.value ?? '').trim();
    const message = (form.querySelector<HTMLTextAreaElement>('[name="message"]')?.value ?? '').trim();
    const serviceOption = (form.querySelector<HTMLSelectElement>('[name="service"]')?.value ?? '').trim();
    const bodyText = serviceOption
      ? `[Tipo: ${serviceOption}]\n\n${message}`
      : message;

    try {
      const res = await fetch('/api/requests', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          source: 'cotizacion',
          name,
          email,
          phone: phone || null,
          body: bodyText,
          service_slug: slug,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError((data.error as string) || 'Error al enviar. Intente de nuevo.');
        setSending(false);
        return;
      }
      setSent(true);
    } catch {
      setError('Error de conexión. Intente de nuevo.');
    } finally {
      setSending(false);
    }
  }

  return (
    <section className="section-padding bg-white">
      <div className="container-custom mx-auto max-w-2xl px-4 sm:px-6 lg:px-8">
        <h1 className="heading-1">{title}</h1>
        <p className="mt-4 text-steel-600">{description}</p>
        {sent ? (
          <div className="mt-12 rounded-xl border border-steel-200 bg-steel-50/50 p-8 text-center">
            <p className="text-steel-700">Hemos recibido su solicitud. Nos pondremos en contacto a la brevedad.</p>
            <Link href={`/${slug}`} className="mt-6 inline-block font-medium text-accent hover:underline">Volver al inicio</Link>
          </div>
        ) : (
          <>
            {error && <p className="mt-4 rounded-lg bg-red-50 px-4 py-2 text-sm text-red-800">{error}</p>}
            <form onSubmit={handleSubmit} className="mt-12 space-y-6 rounded-xl border border-steel-200 bg-white p-6 shadow-sm">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-primary">Nombre / Empresa *</label>
              <input id="name" name="name" type="text" required className="mt-1 w-full rounded-lg border border-steel-300 px-3 py-2 focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent" />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-primary">Email *</label>
              <input id="email" name="email" type="email" required className="mt-1 w-full rounded-lg border border-steel-300 px-3 py-2 focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent" />
            </div>
            <div>
              <label htmlFor="phone" className="block text-sm font-medium text-primary">Teléfono</label>
              <input id="phone" name="phone" type="tel" className="mt-1 w-full rounded-lg border border-steel-300 px-3 py-2 focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent" />
            </div>
            {serviceOptions.length > 0 && (
              <div>
                <label htmlFor="service" className="block text-sm font-medium text-primary">Tipo de servicio</label>
                <select id="service" name="service" className="mt-1 w-full rounded-lg border border-steel-300 px-3 py-2 focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent">
                  {serviceOptions.map((o) => (
                    <option key={o.value} value={o.value}>{o.label}</option>
                  ))}
                </select>
              </div>
            )}
            <div>
              <label htmlFor="message" className="block text-sm font-medium text-primary">Descripción del proyecto *</label>
              <textarea id="message" name="message" rows={5} required className="mt-1 w-full rounded-lg border border-steel-300 px-3 py-2 focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent" placeholder="Describa brevemente el proyecto o necesidad." />
            </div>
            <button type="submit" disabled={sending} className="w-full rounded-lg bg-accent px-4 py-3 font-medium text-white hover:bg-accent-light disabled:opacity-70">Enviar solicitud</button>
          </form>
          </>
        )}
      </div>
    </section>
  );
}
