import type {Metadata} from 'next';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import {BUSINESS_INFO} from '../../data/businessInfo';
import {createPageMetadata} from '../../lib/site';

export const metadata: Metadata = createPageMetadata(
  'Painting Quotes Melbourne | Jafi Painters Group',
  'Request a free Melbourne painting quote by phone, WhatsApp or email, and prepare your project details for Jafi Painters Group.',
  '/contact'
);

export default function ContactLayout({
  children,
}: Readonly<{children: React.ReactNode}>) {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <section className="bg-[#1B3B6F] text-white py-12 lg:py-16 border-b border-white/10">
          <div className="max-w-[1480px] mx-auto px-3 sm:px-4 lg:px-5">
            <p className="text-xs font-semibold text-[#E69F00] mb-2">
              Contact &amp; Free Quote
            </p>
            <h1 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight text-white text-balance max-w-2xl">
              Request Your Free On-Site Painting Quote
            </h1>
            <p className="mt-4 text-base text-[#D4DFEF] max-w-2xl">
              Call or message us on WhatsApp Business at{' '}
              <span className="font-mono text-white">
                {BUSINESS_INFO.phones[0].display}
              </span>
              , or share your project details below to prepare a quote request
              for {BUSINESS_INFO.legalName} in Melbourne.
            </p>
          </div>
        </section>
        {children}
      </main>
      <Footer />
    </div>
  );
}
