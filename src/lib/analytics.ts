'use client';

import {sendGAEvent} from '@next/third-parties/google';

export function trackPhoneClick(location: string): void {
  sendGAEvent('event', 'phone_click', {
    link_location: location,
  });
}

export function trackWhatsAppClick(location: string): void {
  sendGAEvent('event', 'whatsapp_click', {
    link_location: location,
  });
}

export function trackGenerateLead(): void {
  sendGAEvent('event', 'generate_lead', {
    method: 'quote_form',
  });
}
