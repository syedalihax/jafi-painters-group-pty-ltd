import type {Metadata} from 'next';
import {createPageMetadata} from '../../../lib/site';

export const metadata: Metadata = createPageMetadata(
  'Epoxy Flake Flooring Melbourne | Jafi Painters',
  'Epoxy flake flooring in Melbourne for garages, workshops and selected concrete floors. Ask about preparation and a free quote.',
  '/services/epoxy-flake-flooring-melbourne'
);

export default function EpoxyFlakeFlooringMelbourneLayout({
  children,
}: Readonly<{children: React.ReactNode}>) {
  return children;
}
