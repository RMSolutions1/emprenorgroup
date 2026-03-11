import type { Metadata } from 'next';
import Link from 'next/link';
import { CotizacionService } from '@/components/service-pages/CotizacionService';
import { SOLUCIONES_ELECTRICAS_SERVICIOS } from '@/lib/soluciones-electricas-data';
import { Zap, Clock, FileCheck, Phone } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Solicitar cotización | Soluciones Eléctricas',
  description: 'Solicite presupuesto para instalaciones eléctricas, subestaciones, tableros o automatización. Respuesta en menos de 48 horas.',
};

export default function SolucionesElectricasCotizacionPage() {
  const options = SOLUCIONES_ELECTRICAS_SERVICIOS.map((s) => ({ value: s.title, label: s.title }));

  return (
    <>
      {/* Hero */}
      <section className="relative bg-primary-dark py-16 lg:py-20">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=1920&q=80')] bg-cover bg-center opacity-10" />
        <div className="container-custom relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-accent/20 px-4 py-2 text-sm font-medium text-accent">
              <Zap className="h-4 w-4" />
              Instalaciones eléctricas
            </span>
            <h1 className="mt-6 text-4xl font-bold text-white sm:text-5xl">
              Solicitar cotización
            </h1>
            <p className="mt-4 text-lg text-steel-300">
              Describa su proyecto o necesidad: subestaciones, tableros, instalaciones de media y baja tensión, 
              puesta a tierra o automatización. Respondemos en menos de 48 horas con una propuesta sin compromiso.
            </p>
          </div>
        </div>
      </section>

      {/* Form + sidebar */}
      <section className="section-padding bg-steel-50">
        <div className="container-custom mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <CotizacionService
                  slug="soluciones-electricas"
                  title="Complete sus datos"
                  description="Indique el tipo de servicio y describa brevemente el proyecto (potencia, ubicación, plazos deseados). Así podemos preparar una propuesta ajustada a su necesidad."
                  serviceOptions={options}
              />
            </div>
            <aside className="space-y-6">
              <div className="rounded-xl border border-steel-200 bg-white p-6 shadow-sm">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent/10 text-accent">
                    <Clock className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-primary">Respuesta en 48 h</h3>
                    <p className="text-sm text-steel-600">Presupuesto sin compromiso a la brevedad.</p>
                  </div>
                </div>
              </div>
              <div className="rounded-xl border border-steel-200 bg-white p-6 shadow-sm">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent/10 text-accent">
                    <FileCheck className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-primary">Proyectos certificados</h3>
                    <p className="text-sm text-steel-600">AEA 90364, IRAM 2071 y documentación as-built.</p>
                  </div>
                </div>
              </div>
              <div className="rounded-xl border border-steel-200 bg-white p-6 shadow-sm">
                <h3 className="font-semibold text-primary">¿Prefiere hablar directo?</h3>
                <p className="mt-2 text-sm text-steel-600">
                  También puede contactarnos por teléfono o WhatsApp para una consulta rápida.
                </p>
                <Link
                  href="/soluciones-electricas/contacto"
                  className="mt-4 inline-flex items-center gap-2 text-accent hover:underline"
                >
                  <Phone className="h-4 w-4" />
                  Ir a contacto
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
