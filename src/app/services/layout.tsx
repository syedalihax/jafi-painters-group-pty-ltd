import type {Metadata} from 'next';
import {createPageMetadata} from '../../lib/site';

export const metadata: Metadata = createPageMetadata(
  'Painting & Epoxy Flooring Services Melbourne | Jafi Painters',
  'Painting and epoxy flooring services in Melbourne for homes, offices, strata and renovation projects. Request a free quote.',
  '/services'
);

export default function ServicesLayout({
  children,
}: Readonly<{children: React.ReactNode}>) {
  return children;
}
