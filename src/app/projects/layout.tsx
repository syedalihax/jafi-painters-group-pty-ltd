import type {Metadata} from 'next';
import {createPageMetadata} from '../../lib/site';

export const metadata: Metadata = createPageMetadata(
  'Melbourne Painting Project Examples | Jafi Painters Group',
  'Explore Melbourne interior and exterior painting project examples, finishes, surfaces and coating details.',
  '/projects'
);

export default function ProjectsLayout({
  children,
}: Readonly<{children: React.ReactNode}>) {
  return children;
}
