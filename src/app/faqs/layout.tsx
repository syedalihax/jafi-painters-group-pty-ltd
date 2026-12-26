import type {Metadata} from 'next';
import {createPageMetadata} from '../../lib/site';

export const metadata: Metadata = createPageMetadata(
  'Painting FAQs Melbourne | Jafi Painters Group',
  'Answers about Melbourne painting quotes, preparation, coating systems, occupied homes and commercial schedules.',
  '/faqs'
);

export default function FaqsLayout({
  children,
}: Readonly<{children: React.ReactNode}>) {
  return children;
}
