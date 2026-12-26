import type {Metadata} from 'next';
import {createPageMetadata} from '../../../lib/site';

export const metadata: Metadata = createPageMetadata(
  'Exterior Painters Melbourne | Jafi Painters',
  'Exterior painting in Melbourne for weatherboards, render, brick, fascia and eaves. Ask about surface preparation and a free quote.',
  '/services/exterior-painting'
);

export default function ExteriorPaintingLayout({
  children,
}: Readonly<{children: React.ReactNode}>) {
  return children;
}
