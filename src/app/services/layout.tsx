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
      <main className="flex-1">
        <section className="bg-[#1B3B6F] text-white py-12 lg:py-16 border-b border-white/10">
          <div className="max-w-[1480px] mx-auto px-3 sm:px-4 lg:px-5">
            <p className="text-xs font-semibold text-[#E69F00] mb-2">
              Services · Interior &amp; Exterior
            </p>
            <h1 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight text-white text-balance max-w-2xl">
              Painting &amp; Flooring Services in Melbourne
            </h1>
            <p className="mt-4 text-base text-[#D4DFEF] max-w-2xl leading-relaxed">
              Explore painting and flooring services for Melbourne homes,
              commercial spaces, strata properties and renovation projects before
              booking your free on-site quote.
            </p>
          </div>
        </section>
        {children}
      </main>
      <Footer />
    </div>
  );
}
