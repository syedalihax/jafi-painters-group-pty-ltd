'use client';

import {useEffect, useRef, useState} from 'react';
import Link from 'next/link';
import {usePathname} from 'next/navigation';
import {Menu, X} from 'lucide-react';
import {BUSINESS_INFO} from '../data/businessInfo';
import {trackWhatsAppClick} from '../lib/analytics';
import WhatsAppIcon from './WhatsAppIcon';

const NAV_LINKS = [
  {label: 'Home', href: '/'},
  {label: 'Services', href: '/services'},
  {label: 'Projects', href: '/projects'},
  {label: 'About', href: '/about'},
  {label: 'Contact', href: '/contact'},
];

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!mobileOpen) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };

    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKeyDown);
      menuButtonRef.current?.focus();
    };
  }, [mobileOpen]);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <>
      <header className="sticky top-0 z-40 bg-[#141820]/95 backdrop-blur-sm border-b border-white/12">
        <div className="max-w-[1480px] mx-auto px-3 sm:px-4 lg:px-5 h-16 flex items-center justify-between gap-8">
          <Link
            href="/"
            className="font-display text-lg font-semibold tracking-tight text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E69F00]"
          >
            {BUSINESS_INFO.shortName}
          </Link>

          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-[#B8C2D1]"
          >
            {NAV_LINKS.map((item) => {
              const isActive =
                item.href === '/'
                  ? pathname === '/'
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`py-1 transition-colors duration-150 whitespace-nowrap shrink-0 hover:text-white hover:underline underline-offset-4 ${
                    isActive
                      ? 'text-[#E69F00] underline underline-offset-4'
                      : ''
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <a
              href={BUSINESS_INFO.whatsapp.href}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackWhatsAppClick('navbar_desktop')}
              className="hidden md:inline-flex items-center justify-center gap-2 px-4 py-2 text-sm font-semibold bg-[#25D366] hover:bg-[#1FB858] text-[#0D1016] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              <WhatsAppIcon className="w-4 h-4 shrink-0" />
              <span>WhatsApp</span>
            </a>

            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation"
              aria-label={
                mobileOpen ? 'Close navigation menu' : 'Open navigation menu'
              }
              className="md:hidden inline-flex items-center justify-center w-11 h-11 text-white rounded-lg hover:bg-white/10 transition-colors duration-150 cursor-pointer"
            >
              {mobileOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>
      </header>

      <div
        className={`md:hidden fixed inset-0 z-50 transition-opacity duration-300 motion-reduce:transition-none ${
          mobileOpen
            ? 'opacity-100 pointer-events-auto'
            : 'opacity-0 pointer-events-none'
        }`}
        aria-hidden={!mobileOpen}
        inert={!mobileOpen}
      >
        <button
          type="button"
          aria-label="Close navigation menu"
          onClick={() => setMobileOpen(false)}
          className="absolute inset-0 w-full h-full bg-black/65 cursor-pointer"
          tabIndex={-1}
        />

        <div
          id="mobile-navigation"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className={`absolute inset-y-0 right-0 w-[85vw] max-w-[360px] h-dvh bg-[#141820] border-l border-white/12 shadow-2xl transition-transform duration-300 ease-out motion-reduce:transition-none ${
            mobileOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div className="h-16 px-4 flex items-center justify-between border-b border-white/12">
            <span className="font-display text-lg font-semibold text-white">
              {BUSINESS_INFO.shortName}
            </span>
            <button
              ref={closeButtonRef}
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label="Close navigation menu"
              className="inline-flex items-center justify-center w-11 h-11 text-white rounded-lg hover:bg-white/10 transition-colors duration-150 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <nav
            aria-label="Mobile navigation"
            className="px-4 py-5 flex flex-col gap-1"
          >
            {[...NAV_LINKS, {label: 'FAQs', href: '/faqs'}].map((item) => {
              const isActive =
                item.href === '/'
                  ? pathname === '/'
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`px-3 py-3 text-base font-medium rounded-lg transition-colors duration-150 ${
                    isActive
                      ? 'bg-white/10 text-[#E69F00]'
                      : 'text-white hover:bg-white/10'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <a
              href={BUSINESS_INFO.whatsapp.href}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => {
                trackWhatsAppClick('navbar_mobile');
                setMobileOpen(false);
              }}
              className="mt-3 w-full inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold bg-[#25D366] hover:bg-[#1FB858] text-[#0D1016] rounded-lg transition-colors duration-150"
            >
              <WhatsAppIcon className="w-4 h-4 shrink-0" />
              <span>WhatsApp</span>
            </a>
          </nav>
        </div>
      </div>
    </>
  );
}
