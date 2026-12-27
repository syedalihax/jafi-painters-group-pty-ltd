import Image from 'next/image';
import Link from 'next/link';
import {ArrowRight, Check} from 'lucide-react';
import Navbar from './Navbar';
import Footer from './Footer';
import FaqAccordion from './FaqAccordion';
import {PROJECTS, type ProjectItem} from '../data/businessInfo';
import type {ServicePageData} from '../data/servicePages';
import {SITE_URL} from '../lib/site';

interface ServicePageProps {
  data: ServicePageData;
}

function getRelatedProjects(ids: string[]): ProjectItem[] {
  return ids
    .map((id) => PROJECTS.find((project) => project.id === id))
    .filter((project): project is ProjectItem => Boolean(project));
}

export default function ServicePage({data}: ServicePageProps) {
  const relatedProjects = getRelatedProjects(data.relatedProjectIds);
  const serviceUrl = new URL(
    data.route ?? `/services/${data.slug}`,
    SITE_URL
  ).href;
  const serviceJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${serviceUrl}#service`,
    name: data.h1,
    description: data.description,
    url: serviceUrl,
    areaServed: 'Melbourne',
    provider: {
      '@id': `${SITE_URL.href}#organization`,
    },
  };
  const quoteScope =
    data.quoteScope ??
    (data.slug === 'commercial-painting'
      ? 'Commercial & Strata'
      : data.slug === 'exterior-painting'
        ? 'Exterior'
        : 'Interior');

  return (
    <div className="min-h-screen flex flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(serviceJsonLd).replace(/</g, '\\u003c'),
        }}
      />
      <Navbar />

      <main className="flex-1">
        <section className="bg-[#1B3B6F] text-white py-12 lg:py-16 border-b border-white/10">
          <div
            className={`max-w-[1480px] mx-auto px-3 sm:px-4 lg:px-5 ${
              data.heroImage
                ? 'grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center'
                : ''
            }`}
          >
            <div className={data.heroImage ? 'lg:col-span-6' : ''}>
              <p className="text-xs font-semibold text-[#E69F00] mb-2">
                {data.eyebrow}
              </p>
              <h1 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight text-white text-balance max-w-3xl">
                {data.h1}
              </h1>
              <p className="mt-4 text-base text-[#D4DFEF] max-w-2xl leading-relaxed">
                {data.intro}
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-4">
                <Link
                  href={`/contact?scope=${encodeURIComponent(quoteScope)}&note=${encodeURIComponent(
                    `Service requested: ${data.h1}`
                  )}`}
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold bg-[#E69F00] text-[#141820] rounded-lg hover:bg-[#CF8F00] transition-colors"
                >
                  Request a Free Quote
                  <ArrowRight className="w-4 h-4" />
                </Link>
                {data.relatedServiceLink && (
                  <Link
                    href={data.relatedServiceLink.href}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-white underline decoration-white/50 underline-offset-4 hover:decoration-white"
                  >
                    {data.relatedServiceLink.label}
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                )}
              </div>
            </div>
            {data.heroImage && (
              <div className="relative lg:col-span-6 aspect-[16/10] overflow-hidden rounded-xl border border-white/15 bg-black/10">
                <Image
                  src={data.heroImage}
                  alt={data.heroImageAlt ?? `${data.h1} service`}
                  fill
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  loading="eager"
                  className="object-cover"
                />
              </div>
            )}
          </div>
        </section>

        {data.serviceGuide && (
          <section className="bg-[#E4E7EC] text-[#141820] py-10 lg:py-14">
            <div className="max-w-[1480px] mx-auto px-3 sm:px-4 lg:px-5">
              <p className="text-xs font-semibold text-[#1B3B6F] mb-2">
                Service Planning Guide
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#141820]">
                Typical service details
              </h2>
              <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
                <article className="bg-white border border-[#141820]/10 rounded-xl p-5">
                  <h3 className="text-sm font-semibold text-[#1B3B6F]">
                    Example Melbourne suburbs
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#141820]/80">
                    {data.serviceGuide.exampleAreas}
                  </p>
                </article>
                <article className="bg-white border border-[#141820]/10 rounded-xl p-5">
                  <h3 className="text-sm font-semibold text-[#1B3B6F]">
                    Typical duration
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#141820]/80">
                    {data.serviceGuide.typicalDuration}
                  </p>
                </article>
                <article className="bg-white border border-[#141820]/10 rounded-xl p-5">
                  <h3 className="text-sm font-semibold text-[#1B3B6F]">
                    Typical scope &amp; materials
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#141820]/80">
                    {data.serviceGuide.scopeAndMaterials}
                  </p>
                </article>
              </div>
              <p className="mt-4 text-xs leading-relaxed text-[#141820]/65">
                These are typical planning examples. Actual scope and timing
                depend on the property, preparation and site assessment.
              </p>
            </div>
          </section>
        )}

        <section className="bg-[#F4F5F7] text-[#141820] py-14 lg:py-20">
          <div className="max-w-[1480px] mx-auto px-3 sm:px-4 lg:px-5 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold text-[#1B3B6F] mb-2">
                Service Scope
              </p>
              <h2 className="font-display text-2xl sm:text-4xl font-semibold text-[#141820] text-balance">
                {data.includedTitle}
              </h2>
              <ul className="mt-6 border-t border-[#141820]/15 divide-y divide-[#141820]/15">
                {data.included.map((item) => (
                  <li
                    key={item}
                    className="py-4 flex items-start gap-3 text-sm sm:text-base leading-relaxed text-[#141820]/80"
                  >
                    <Check className="w-5 h-5 text-[#1B3B6F] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-5 bg-white border border-[#141820]/12 rounded-xl p-6 sm:p-8">
              <p className="text-xs font-semibold text-[#1B3B6F] mb-2">
                Surface Guide
              </p>
              <h2 className="font-display text-xl sm:text-2xl font-semibold text-[#141820]">
                {data.surfacesTitle}
              </h2>
              <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
                {data.surfaces.map((surface) => (
                  <p
                    key={surface}
                    className="rounded-lg bg-[#F4F5F7] border border-[#141820]/10 px-4 py-3 text-sm text-[#141820]/80"
                  >
                    {surface}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="bg-[#E4E7EC] text-[#141820] py-14 lg:py-20">
          <div className="max-w-[1480px] mx-auto px-3 sm:px-4 lg:px-5 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
            <div className="lg:col-span-6">
              <p className="text-xs font-semibold text-[#1B3B6F] mb-2">
                Preparation
              </p>
              <h2 className="font-display text-2xl sm:text-4xl font-semibold text-[#141820] text-balance">
                {data.preparationTitle}
              </h2>
              <ol className="mt-6 space-y-4">
                {data.preparation.map((step, index) => (
                  <li key={step} className="flex gap-4 items-start">
                    <span className="w-8 h-8 rounded-full bg-[#1B3B6F] text-white font-mono text-xs flex items-center justify-center shrink-0">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <p className="text-sm sm:text-base leading-relaxed text-[#141820]/80 pt-1">
                      {step}
                    </p>
                  </li>
                ))}
              </ol>
            </div>

            <div className="lg:col-span-6 bg-[#141820] text-white rounded-xl p-6 sm:p-8">
              <p className="text-xs font-semibold text-[#E69F00] mb-2">
                Free Quote Process
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-white">
                How quoting works
              </h2>
              <ol className="mt-6 space-y-5">
                {data.quoteSteps.map((step, index) => (
                  <li key={step} className="flex gap-4 items-start">
                    <span className="font-mono text-xs text-[#E69F00] pt-1">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <p className="text-sm sm:text-base leading-relaxed text-[#D4DFEF]">
                      {step}
                    </p>
                  </li>
                ))}
              </ol>
              <Link
                href={`/contact?scope=${encodeURIComponent(quoteScope)}`}
                className="mt-7 inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold bg-[#E69F00] text-[#141820] rounded-lg hover:bg-[#CF8F00] transition-colors"
              >
                Start Your Quote
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>

        <section className="bg-[#F4F5F7] text-[#141820] py-14 lg:py-20">
          <div className="max-w-[1480px] mx-auto px-3 sm:px-4 lg:px-5">
            <p className="text-xs font-semibold text-[#1B3B6F] mb-2">
              Related Project Examples
            </p>
            <h2 className="font-display text-2xl sm:text-4xl font-semibold text-[#141820] text-balance">
              Project examples related to this service
            </h2>
            {relatedProjects.length > 0 ? (
              <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-5">
                {relatedProjects.map((project) => (
                  <Link
                    key={project.id}
                    href={`/projects/${project.slug}`}
                    className="group block"
                  >
                    <article className="h-full bg-white border border-[#141820]/12 rounded-xl overflow-hidden group-hover:border-[#1B3B6F] transition-colors">
                      <div className="relative aspect-[16/10] bg-[#E4E7EC]">
                        <Image
                          src={project.afterImage}
                          alt={project.afterAlt}
                          fill
                          sizes="(min-width: 768px) 33vw, 100vw"
                          className="object-cover"
                        />
                      </div>
                      <div className="p-5">
                        <p className="text-xs font-semibold text-[#1B3B6F]">
                          {project.category} · {project.location}
                        </p>
                        <h3 className="font-display text-lg font-semibold text-[#141820] mt-2 group-hover:text-[#1B3B6F]">
                          {project.title}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-[#141820]/75">
                          {project.summary}
                        </p>
                        <p className="mt-4 text-sm font-semibold text-[#1B3B6F]">
                          View project details →
                        </p>
                      </div>
                    </article>
                  </Link>
                ))}
              </div>
            ) : (
              <p className="mt-6 rounded-lg border border-[#E69F00]/40 bg-white px-5 py-4 text-sm leading-relaxed text-[#141820]/75">
                Verified commercial project evidence is pending client confirmation.
              </p>
            )}

            {/* TODO(client): Confirm whether verified commercial project evidence is available for this page. */}
          </div>
        </section>

        <section className="bg-[#141820] text-white py-14 lg:py-20">
          <div className="max-w-[1480px] mx-auto px-3 sm:px-4 lg:px-5 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-4">
              <p className="text-xs font-semibold text-[#E69F00] mb-2">
                FAQs
              </p>
              <h2 className="font-display text-2xl sm:text-4xl font-semibold text-white text-balance">
                Common questions about this service
              </h2>
            </div>
            <div className="lg:col-span-8">
              <FaqAccordion items={data.faqs} dark />
            </div>
          </div>
        </section>

        <section className="bg-[#1B3B6F] text-white py-12 lg:py-16">
          <div className="max-w-[1480px] mx-auto px-3 sm:px-4 lg:px-5 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div>
              <p className="text-xs font-semibold text-[#E69F00] mb-2">
                Free On-Site Quote
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-white">
                Plan your Melbourne painting project
              </h2>
            </div>
            <Link
              href={`/contact?scope=${encodeURIComponent(quoteScope)}`}
              className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold bg-[#E69F00] text-[#141820] rounded-lg hover:bg-[#CF8F00] transition-colors shrink-0"
            >
              Request a Free Quote
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
