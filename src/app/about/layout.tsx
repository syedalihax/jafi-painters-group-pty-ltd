import type {Metadata} from 'next';
import {createPageMetadata} from '../../lib/site';

export const metadata: Metadata = createPageMetadata(
  'About Melbourne Painters | Jafi Painters Group',
  'Learn about Jafi Painters Group’s Melbourne painting approach, preparation standards and four-stage project workflow.',
  '/about'
);

export default function AboutLayout({
  children,
}: Readonly<{children: React.ReactNode}>) {
  return children;
}
