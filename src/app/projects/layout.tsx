import type {Metadata} from 'next';
import {createPageMetadata} from '../../lib/site';

export const metadata: Metadata = createPageMetadata(
  'Melbourne Painting Project Examples | Jafi Painters Group',
  'Explore illustrative Melbourne interior and exterior painting examples. Locations, timelines, specifications and images are samples, not verified client work.',
  '/projects'
);

export default function ProjectsLayout({
  children,
}: Readonly<{children: React.ReactNode}>) {
  return children;
}
