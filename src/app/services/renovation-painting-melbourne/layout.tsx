import type {Metadata} from 'next';
import {createPageMetadata} from '../../../lib/site';

export const metadata: Metadata = createPageMetadata(
  'Renovation Painting Melbourne | Jafi Painters',
  'Renovation painting in Melbourne for updated rooms, repairs, extensions and whole-property refreshes. Ask for a free on-site quote.',
  '/services/renovation-painting-melbourne'
);

export default function RenovationPaintingMelbourneLayout({
  children,
}: Readonly<{children: React.ReactNode}>) {
  return children;
}
