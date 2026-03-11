'use client';

import { Phone, Clock, MapPin, MessageCircle } from 'lucide-react';
import { useSiteConfig } from '@/lib/site-config-context';

export function TopBar() {
  const config = useSiteConfig();
  const schedule = config.schedule ?? '';
  const locationShort = config.locationShort ?? config.address ?? '';
  const phoneRaw = config.phoneRaw ?? config.phone?.replace(/\s/g, '') ?? '';
  const phone = config.phone ?? '';
  const whatsappUrl = config.whatsappUrl ?? (phoneRaw ? `https://wa.me/${phoneRaw}` : '#');

  return (
    <div className="border-b border-steel-100 bg-primary-dark">
      <div className="container-custom mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 py-2 text-sm">
        <div className="flex items-center gap-4 text-steel-400">
          <span className="hidden items-center gap-1.5 sm:flex">
            <Clock className="h-4 w-4 text-accent" />
            {schedule}
          </span>
          <span className="hidden items-center gap-1.5 lg:flex">
            <MapPin className="h-4 w-4 text-accent" />
            {locationShort}
          </span>
        </div>
        <div className="flex items-center gap-3">
          <a
            href={`tel:${phoneRaw}`}
            className="flex items-center gap-1.5 text-steel-400 transition hover:text-white"
          >
            <Phone className="h-4 w-4 text-accent" />
            <span className="hidden sm:inline">{phone}</span>
          </a>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 rounded-lg bg-green-600 px-3 py-1 font-medium text-white transition hover:bg-green-700"
          >
            <MessageCircle className="h-4 w-4" />
            <span className="hidden sm:inline">WhatsApp</span>
          </a>
        </div>
      </div>
    </div>
  );
}
