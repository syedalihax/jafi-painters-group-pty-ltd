import type {Metadata} from 'next';
import {createPageMetadata} from '../../lib/site';

export const metadata: Metadata = createPageMetadata(
  'Painting Quotes Melbourne | Jafi Painters Group',
  'Request a free Melbourne painting quote by phone, WhatsApp or email, and prepare your project details for Jafi Painters Group.',
  '/contact'
);

export default function ContactLayout({
  children,
}: Readonly<{children: React.ReactNode}>) {
  return children;
}
