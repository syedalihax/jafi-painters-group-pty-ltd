import type {Metadata} from 'next';
import {createPageMetadata} from '../../lib/site';

export const metadata: Metadata = createPageMetadata(
  'Residential Painting Melbourne | Jafi Painters',
  'Residential painting in Melbourne for occupied homes, renovations, apartments and pre-sale refreshes. Request a free on-site quote.',
  '/residential-painting-melbourne'
);

export default function ResidentialPaintingMelbourneLayout({
  children,
}: Readonly<{children: React.ReactNode}>) {
  return children;
}
