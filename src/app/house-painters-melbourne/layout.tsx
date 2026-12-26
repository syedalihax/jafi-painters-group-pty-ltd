import type {Metadata} from 'next';
import {createPageMetadata} from '../../lib/site';

export const metadata: Metadata = createPageMetadata(
  'House Painters Melbourne | Jafi Painters',
  'Melbourne house painters for interior, exterior and residential repainting. Ask about preparation, coatings and a free on-site quote.',
  '/house-painters-melbourne'
);

export default function HousePaintersMelbourneLayout({
  children,
}: Readonly<{children: React.ReactNode}>) {
  return children;
}
