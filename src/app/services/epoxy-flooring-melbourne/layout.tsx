import type {Metadata} from 'next';
import {createPageMetadata} from '../../../lib/site';

export const metadata: Metadata = createPageMetadata(
  'Epoxy Flooring Melbourne | Jafi Painters',
  'Epoxy flooring in Melbourne for garages, workshops, commercial floors and selected renovation projects. Ask about preparation and a free quote.',
  '/services/epoxy-flooring-melbourne'
);

export default function EpoxyFlooringMelbourneLayout({
  children,
}: Readonly<{children: React.ReactNode}>) {
  return children;
}
