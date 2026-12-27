import type {Metadata} from 'next';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import {createPageMetadata} from '../../lib/site';

export const metadata: Metadata = createPageMetadata(
  'Painting & Epoxy Flooring Services Melbourne | Jafi Painters',
  'Painting and epoxy flooring services in Melbourne for homes, offices, strata and renovation projects. Request a free quote.',
  '/services'
);

export default function ServicesLayout({
  children,
}: Readonly<{children: React.ReactNode}>) {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}
