import { HomePageContent } from '@/components/home/HomePageContent';
import {
  getPublicServices,
  getPublicProjects,
  getPublicFaq,
  getPublicClients,
  mapPublicProjectsToGalleryItems,
} from '@/lib/public-data';
import { FEATURED_PROJECTS } from '@/lib/home-data';
import type { ServiceCardItem } from '@/components/services/ServiceCards';

const FEATURED_COUNT = 8;

export default async function HomePage() {
  const [services, projects, faqFromDb, clientsFromDb] = await Promise.all([
    getPublicServices(),
    getPublicProjects(),
    getPublicFaq(),
    getPublicClients().catch(() => []),
  ]);

  const servicesForCards: ServiceCardItem[] | null =
    services.length > 0
      ? services.map((s) => ({
          slug: s.slug,
          title: s.title,
          shortTitle: s.short_title,
          description: s.description ?? '',
          icon: s.icon ?? 'building',
        }))
      : null;

  const fromDb = mapPublicProjectsToGalleryItems(projects);
  const featuredProjects =
    fromDb.length > 0 ? fromDb.slice(0, FEATURED_COUNT) : FEATURED_PROJECTS;

  const faqItems =
    faqFromDb.length > 0
      ? faqFromDb.map((f) => ({ question: f.question, answer: f.answer }))
      : null;

  const clientLogos =
    clientsFromDb.length > 0
      ? clientsFromDb.map((c) => ({ name: c.name, logo_url: c.logo_url }))
      : null;

  return (
    <HomePageContent
      services={servicesForCards}
      featuredProjects={featuredProjects}
      faqItems={faqItems}
      clientLogos={clientLogos}
    />
  );
}
