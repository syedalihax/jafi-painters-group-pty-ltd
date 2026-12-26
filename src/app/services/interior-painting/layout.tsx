import type {Metadata} from 'next';
import {createPageMetadata} from '../../../lib/site';

export const metadata: Metadata = createPageMetadata(
  'Interior Painters Melbourne | Jafi Painters',
  'Interior painting in Melbourne for walls, ceilings, doors and trim. Ask about preparation, coating choices and a free on-site quote.',
  '/services/interior-painting'
);

export default function InteriorPaintingLayout({
  children,
}: Readonly<{children: React.ReactNode}>) {
  return children;
}
