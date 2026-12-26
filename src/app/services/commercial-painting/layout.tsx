import type {Metadata} from 'next';
import {createPageMetadata} from '../../../lib/site';

export const metadata: Metadata = createPageMetadata(
  'Commercial Painters Melbourne | Jafi Painters',
  'Commercial and strata painting in Melbourne for offices, retail fit-outs and common areas. Ask about scheduling and a free quote.',
  '/services/commercial-painting'
);

export default function CommercialPaintingLayout({
  children,
}: Readonly<{children: React.ReactNode}>) {
  return children;
}
