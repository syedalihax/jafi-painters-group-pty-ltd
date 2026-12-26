'use client';

import {FormEvent, Suspense, useEffect, useState} from 'react';
import {useSearchParams} from 'next/navigation';
import {
  AlertCircle,
  CheckCircle2,
  Mail,
  Phone,
} from 'lucide-react';
import WhatsAppIcon from '../../components/WhatsAppIcon';
import {BUSINESS_INFO} from '../../data/businessInfo';
import {
  trackGenerateLead,
  trackPhoneClick,
  trackWhatsAppClick,
} from '../../lib/analytics';

interface FormErrors {
  name?: string;
  contact?: string;
}

function isValidContact(value: string): boolean {
  const trimmed = value.trim();
  if (!trimmed) return false;
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const digitsOnly = trimmed.replace(/[\s\-()+]/g, '');
  const phonePattern = /^\d{8,15}$/;
  return emailPattern.test(trimmed) || phonePattern.test(digitsOnly);
}

function ContactPageContent() {
  const searchParams = useSearchParams();
  const initialScope = searchParams.get('scope');
  const initialSector = searchParams.get('sector');
  const initialNote = searchParams.get('note');

  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [suburb, setSuburb] = useState('');
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const context = [];
    if (
      initialScope === 'Interior' ||
      initialScope === 'Exterior' ||
      initialScope === 'Interior & Exterior'
    ) {
      context.push(`Painting scope: ${initialScope}`);
    }
    if (initialSector === 'Domestic' || initialSector === 'Commercial') {
      context.push(`Property type: ${initialSector}`);
    }

    const additions = [initialNote, context.join('\n')].filter(
      (value): value is string => Boolean(value)
    );
    if (additions.length === 0) return;

    setNotes((prev) => {
      let next = prev;
      additions.forEach((addition) => {
        if (!next.includes(addition)) {
          next = next ? `${addition}\n${next}` : addition;
        }
      });
      return next;
    });
  }, [initialScope, initialSector, initialNote]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const nextErrors: FormErrors = {};

    if (!name.trim()) {
      nextErrors.name = 'Please enter your name.';
    }
    if (!isValidContact(contact)) {
      nextErrors.contact =
        'Enter a valid Australian phone number (at least 8 digits) or email address.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    setSubmitted(true);
    trackGenerateLead();
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(
      `Free Quote Request — ${name.trim()}`
    );
    const body = encodeURIComponent(
      [
        `Name: ${name.trim()}`,
        `Contact: ${contact.trim()}`,
        `Suburb / Location: ${suburb.trim() || 'Not specified'}`,
        '',
        'Project Details:',
        notes.trim() || 'No additional notes provided.',
      ].join('\n')
    );
    return `mailto:${BUSINESS_INFO.email}?subject=${subject}&body=${body}`;
  };

  const buildWhatsappHref = () => {
    const text = encodeURIComponent(
      [
        `Hi Jafi Painters Group, I'd like a Free Quote:`,
        `Name: ${name.trim()}`,
        `Contact: ${contact.trim()}`,
        `Suburb: ${suburb.trim() || 'Not specified'}`,
        notes.trim() ? `Notes: ${notes.trim()}` : '',
      ]
        .filter(Boolean)
        .join('\n')
    );
    return `https://wa.me/61400840986?text=${text}`;
  };

  return (
    <section className="bg-[#F4F5F7] text-[#141820] py-14 lg:py-20">
        <div className="max-w-[1480px] mx-auto px-3 sm:px-4 lg:px-5 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Column: Business Card Contact Directory */}
          <div className="lg:col-span-5 bg-[#141820] text-white rounded-xl p-6 sm:p-8 border border-white/10">
            <p className="text-xs font-semibold tracking-wide text-[#E69F00] mb-2">
              Direct Business Contact
            </p>
            <h2 className="font-display text-2xl font-semibold text-white">
              {BUSINESS_INFO.legalName}
            </h2>
            <p className="mt-2 text-sm text-[#B8C2D1]">
              {BUSINESS_INFO.tagline} · {BUSINESS_INFO.country}
            </p>

            <div className="mt-7 border-t border-white/12 divide-y divide-white/12">
              {BUSINESS_INFO.phones.map((phone) => (
                <div key={phone.display} className="py-4">
                  <p className="text-xs text-[#8E9BB0]">Direct Phone Call</p>
                  <a
                    href={phone.href}
                    onClick={() => trackPhoneClick('contact_directory')}
                    className="mt-1 inline-flex items-center gap-2 font-mono text-base font-medium tabular-nums text-white hover:text-[#E69F00] transition-colors"
                  >
                    <Phone className="w-4 h-4 text-[#E69F00] shrink-0" />
                    <span>{phone.display}</span>
                  </a>
                </div>
              ))}

              <div className="py-4">
                <p className="text-xs text-[#8E9BB0]">WhatsApp Business</p>
                <a
                  href={BUSINESS_INFO.whatsapp.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackWhatsAppClick('contact_directory')}
                  className="mt-1 inline-flex items-center gap-2 font-mono text-base font-medium tabular-nums text-white hover:text-[#E69F00] transition-colors"
                >
                  <WhatsAppIcon className="w-4 h-4 text-[#25D366] shrink-0" />
                  <span>{BUSINESS_INFO.whatsapp.display}</span>
                </a>
                <p className="mt-1 text-xs text-[#8E9BB0]">
                  Tap to chat directly on WhatsApp Business
                </p>
              </div>

              <div className="py-4">
                <p className="text-xs text-[#8E9BB0]">Email</p>
                <a
                  href={`mailto:${BUSINESS_INFO.email}`}
                  className="mt-1 inline-flex items-center gap-2 text-sm sm:text-base font-medium text-white hover:text-[#E69F00] transition-colors truncate max-w-full"
                >
                  <Mail className="w-4 h-4 text-[#E69F00] shrink-0" />
                  <span className="truncate">{BUSINESS_INFO.email}</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Scope Builder & Free Quote Form */}
          <div className="lg:col-span-7 bg-white border border-[#141820]/10 rounded-xl p-6 sm:p-8">
            <div className="border-b border-[#141820]/10 pb-5 mb-6">
              <p className="text-xs font-semibold text-[#1B3B6F]">
                Free Quote Builder
              </p>
              <h2 className="font-display text-2xl font-semibold text-[#141820] mt-1">
                Tell us about your painting project
              </h2>
            </div>

            {submitted ? (
              <div className="py-4 space-y-5">
                <div className="flex items-start gap-3">
                  <CheckCircle2
                    className="w-6 h-6 text-[#1B3B6F] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-display text-lg font-semibold text-[#141820]">
                      Quote request prepared for {name}
                    </p>
                    <p className="text-sm text-[#141820]/75 mt-1">
                      Send this summary straight to{' '}
                      <span className="font-medium text-[#141820]">
                        {BUSINESS_INFO.email}
                      </span>{' '}
                      or call{' '}
                      <a
                        href={BUSINESS_INFO.phones[0].href}
                        onClick={() => trackPhoneClick('quote_summary')}
                        className="font-mono font-medium underline underline-offset-4"
                      >
                        {BUSINESS_INFO.phones[0].display}
                      </a>
                      .
                    </p>
                  </div>
                </div>

                <div className="bg-[#F4F5F7] border border-[#141820]/10 rounded-lg p-4 text-sm text-[#141820]/85 space-y-1.5">
                  <p>
                    <span className="text-[#141820]/55">Contact:</span> {contact}
                  </p>
                  {suburb.trim() && (
                    <p>
                      <span className="text-[#141820]/55">Suburb:</span> {suburb}
                    </p>
                  )}
                  {notes.trim() && (
                    <p className="pt-1.5 border-t border-[#141820]/10 whitespace-pre-line">
                      {notes}
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <a
                    href={buildWhatsappHref()}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackWhatsAppClick('quote_summary')}
                    className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold bg-[#E69F00] text-[#141820] rounded-lg hover:bg-[#CF8F00] transition-colors whitespace-nowrap"
                  >
                    <WhatsAppIcon className="w-4 h-4" />
                    <span>Send via WhatsApp</span>
                  </a>
                  <a
                    href={buildMailtoHref()}
                    className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold bg-[#1B3B6F] text-white rounded-lg hover:bg-[#152E58] transition-colors whitespace-nowrap"
                  >
                    <Mail className="w-4 h-4" />
                    <span>Send via Email App</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="px-4 py-3 text-sm font-medium text-[#141820] border border-[#141820]/15 rounded-lg hover:border-[#1B3B6F] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    Edit Details
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="quote-name"
                      className="block text-sm font-medium text-[#141820] mb-1.5"
                    >
                      Your Name
                    </label>
                    <input
                      id="quote-name"
                      type="text"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (errors.name) {
                          setErrors((prev) => ({...prev, name: undefined}));
                        }
                      }}
                      placeholder="e.g. Sarah Mitchell"
                      aria-invalid={Boolean(errors.name)}
                      className={`w-full px-3.5 py-3 text-sm bg-[#F8F9FA] border rounded-lg text-[#141820] placeholder:text-[#141820]/40 focus:outline-none focus:bg-white transition-colors ${
                        errors.name
                          ? 'border-[#C92A22]'
                          : 'border-[#141820]/15 focus:border-[#1B3B6F]'
                      }`}
                    />
                    {errors.name && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#C92A22]">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.name}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="quote-contact"
                      className="block text-sm font-medium text-[#141820] mb-1.5"
                    >
                      Phone or Email
                    </label>
                    <input
                      id="quote-contact"
                      type="text"
                      value={contact}
                      onChange={(e) => {
                        setContact(e.target.value);
                        if (errors.contact) {
                          setErrors((prev) => ({...prev, contact: undefined}));
                        }
                      }}
                      placeholder="04xx xxx xxx or email"
                      aria-invalid={Boolean(errors.contact)}
                      className={`w-full px-3.5 py-3 text-sm bg-[#F8F9FA] border rounded-lg text-[#141820] placeholder:text-[#141820]/40 focus:outline-none focus:bg-white transition-colors ${
                        errors.contact
                          ? 'border-[#C92A22]'
                          : 'border-[#141820]/15 focus:border-[#1B3B6F]'
                      }`}
                    />
                    {errors.contact && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#C92A22]">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.contact}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="quote-suburb"
                    className="block text-sm font-medium text-[#141820] mb-1.5"
                  >
                    Suburb / Postcode{' '}
                    <span className="text-[#141820]/45 font-normal">
                      (Optional)
                    </span>
                  </label>
                  <input
                    id="quote-suburb"
                    type="text"
                    value={suburb}
                    onChange={(e) => setSuburb(e.target.value)}
                    placeholder="e.g. Preston VIC 3072"
                    className="w-full px-3.5 py-3 text-sm bg-[#F8F9FA] border border-[#141820]/15 rounded-lg text-[#141820] placeholder:text-[#141820]/40 focus:outline-none focus:bg-white focus:border-[#1B3B6F] transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="quote-notes"
                    className="block text-sm font-medium text-[#141820] mb-1.5"
                  >
                    Project Details{' '}
                    <span className="text-[#141820]/45 font-normal">
                      (Rooms, surfaces, preferred timing)
                    </span>
                  </label>
                  <textarea
                    id="quote-notes"
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="e.g. epoxy floor coating, flaking exterior paint, or 3-bedroom interior repaint."
                    className="w-full px-3.5 py-3 text-sm bg-[#F8F9FA] border border-[#141820]/15 rounded-lg text-[#141820] placeholder:text-[#141820]/40 focus:outline-none focus:bg-white focus:border-[#1B3B6F] transition-colors resize-y"
                  />
                </div>

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <p className="text-xs text-[#141820]/60">
                    Free on-site measure &amp; written quote with zero obligation.
                  </p>
                  <button
                    type="submit"
                    className="px-6 py-3.5 text-sm font-semibold bg-[#E69F00] text-[#141820] rounded-lg hover:bg-[#CF8F00] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Prepare Free Quote
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
    </section>
  );
}

export default function ContactPage() {
  return (
    <Suspense fallback={<div className="flex-1 bg-[#F4F5F7]" />}>
      <ContactPageContent />
    </Suspense>
  );
}
