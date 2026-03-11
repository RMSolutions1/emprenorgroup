'use client';

import { usePathname } from 'next/navigation';
import { Navbar } from '@/components/navbar/Navbar';
import { Footer } from '@/components/footer/Footer';
import { TopBar } from '@/components/topbar/TopBar';

// Rutas que no deben mostrar el header/footer principal
const EXCLUDED_ROUTES = ['/dashboard', '/login'];

export function MainLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  
  // Verificar si la ruta actual está excluida
  const isExcluded = EXCLUDED_ROUTES.some(route => pathname.startsWith(route));
  
  if (isExcluded) {
    return <>{children}</>;
  }
  
  return (
    <>
      <TopBar />
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
    </>
  );
}
