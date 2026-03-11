'use client';

import React, { createContext, useContext, useMemo } from 'react';
import { SITE_CONFIG, OFFICES, SERVICIOS } from '@/lib/constants';
import type { PublicService, PublicOffice } from '@/lib/public-data';

export type SiteConfigMap = Record<string, string>;

type SiteConfigContextValue = {
  config: SiteConfigMap;
  offices: PublicOffice[];
  services: PublicService[];
};

const defaultConfig = Object.fromEntries(
  Object.entries(SITE_CONFIG).map(([k, v]) => [k, String(v)])
) as SiteConfigMap;

const defaultOffices: PublicOffice[] = OFFICES.map((o, i) => ({
  id: i + 1,
  city: o.city,
  address: o.address,
  zip: 'zip' in o && o.zip != null ? o.zip : null,
  phone: o.phone ?? null,
  order_index: i,
}));

const defaultServices: PublicService[] = SERVICIOS.map((s, i) => ({
  id: i + 1,
  slug: s.slug,
  title: s.title,
  short_title: s.shortTitle,
  description: s.description ?? null,
  icon: s.icon ?? null,
  image_url: null,
  order_index: i,
}));

const SiteConfigContext = createContext<SiteConfigContextValue>({
  config: defaultConfig,
  offices: defaultOffices,
  services: defaultServices,
});

export function SiteConfigProvider({
  config: configFromDb,
  offices: officesFromDb,
  services: servicesFromDb,
  children,
}: {
  config: SiteConfigMap | null;
  offices: PublicOffice[] | null;
  services: PublicService[] | null;
  children: React.ReactNode;
}) {
  const value = useMemo<SiteConfigContextValue>(() => ({
    config: configFromDb && Object.keys(configFromDb).length > 0 ? configFromDb : defaultConfig,
    offices: officesFromDb && officesFromDb.length > 0 ? officesFromDb : defaultOffices,
    services: servicesFromDb && servicesFromDb.length > 0 ? servicesFromDb : defaultServices,
  }), [configFromDb, officesFromDb, servicesFromDb]);

  return (
    <SiteConfigContext.Provider value={value}>
      {children}
    </SiteConfigContext.Provider>
  );
}

export function useSiteConfig(): SiteConfigMap {
  return useContext(SiteConfigContext).config;
}

export function useOffices(): PublicOffice[] {
  return useContext(SiteConfigContext).offices;
}

export function usePublicServices(): PublicService[] {
  return useContext(SiteConfigContext).services;
}
