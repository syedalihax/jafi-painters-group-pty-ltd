'use client';

import {useState} from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {ArrowRight} from 'lucide-react';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import {PROJECTS, ProjectItem} from '../../data/businessInfo';

type ProjectFilter = 'All' | 'Interior' | 'Exterior' | 'Commercial';

const FILTERS: ProjectFilter[] = [
  'All',
  'Interior',
  'Exterior',
  'Commercial',
];

function getQuoteHref(project: ProjectItem): string {
  const sector = project.category === 'Commercial' ? 'Commercial' : 'Domestic';
  const scope =
    project.category === 'Commercial' ? 'Interior & Exterior' : project.category;

  return `/contact?scope=${encodeURIComponent(scope)}&sector=${encodeURIComponent(
    sector
  )}&note=${encodeURIComponent(`Similar to project: ${project.title}`)}`;
}

export default function ProjectsPage() {
  const [filter, setFilter] = useState<ProjectFilter>('All');
  const filteredProjects =
    filter === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === filter);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1">
        <section className="bg-[#1B3B6F] text-white py-12 lg:py-16 border-b border-white/10">
          <div className="max-w-[1480px] mx-auto px-3 sm:px-4 lg:px-5 flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <p className="text-xs font-semibold text-[#E69F00] mb-2">
                Melbourne Painting Projects
              </p>
              <h1 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight text-white text-balance">
                Before &amp; After Transformations
              </h1>
              <p className="mt-4 text-base text-[#D4DFEF] max-w-2xl">
                Explore Melbourne interior and exterior project examples,
                compare each finish, and review the project details.
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold bg-[#E69F00] text-[#141820] rounded-lg hover:bg-[#CF8F00] transition-colors whitespace-nowrap self-start md:self-auto"
            >
              <span>Request a Free Quote</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </section>

        <section className="bg-[#F4F5F7] text-[#141820] py-12 lg:py-16">
          <div className="max-w-[1480px] mx-auto px-3 sm:px-4 lg:px-5">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-8">
              <div>
                <p className="text-xs font-semibold text-[#1B3B6F] mb-2">
                  Project Portfolio
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#141820]">
                  Browse all {PROJECTS.length} transformations
                </h2>
              </div>

              <div
                role="group"
                aria-label="Filter projects by category"
                className="inline-flex flex-wrap gap-1 p-1 bg-[#E4E7EC] border border-[#141820]/10 rounded-lg self-start sm:self-auto"
              >
                {FILTERS.map((category) => {
                  const active = filter === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      onClick={() => setFilter(category)}
                      aria-pressed={active}
                      className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                        active
                          ? 'bg-[#1B3B6F] text-white'
                          : 'text-[#141820]/70 hover:text-[#141820]'
                      }`}
                    >
                      {category}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 lg:gap-8">
              {filteredProjects.map((project) => (
                <article
                  key={project.id}
                  className="bg-white border border-[#141820]/12 rounded-xl overflow-hidden"
                >
                  <Link
                    href={`/projects/${project.slug}`}
                    aria-label={`View details for ${project.title}`}
                    className="group relative block aspect-[16/10] overflow-hidden bg-[#E4E7EC]"
                  >
                    <Image
                      src={project.afterImage}
                      alt={project.afterAlt}
                      fill
                      sizes="(min-width: 1280px) 50vw, 100vw"
                      className="object-cover transition-transform duration-200 group-hover:scale-[1.02]"
                    />
                    <span className="absolute bottom-3 right-3 inline-flex items-center gap-2 rounded-md bg-[#141820]/85 px-3 py-2 text-xs font-semibold text-white">
                      View project
                      <ArrowRight className="w-4 h-4" />
                    </span>
                  </Link>

                  <div className="p-5 sm:p-6">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="text-xs font-semibold text-[#1B3B6F]">
                        {project.category} · {project.location}
                      </p>
                      <p className="font-mono text-xs font-medium text-[#141820]/65">
                        {project.duration}
                      </p>
                    </div>

                    <h3 className="font-display text-xl font-semibold text-[#141820] mt-2">
                      <Link
                        href={`/projects/${project.slug}`}
                        className="hover:text-[#1B3B6F] hover:underline underline-offset-4"
                      >
                        {project.title}
                      </Link>
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#141820]/75">
                      {project.summary}
                    </p>

                    <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-[#141820]/10 pt-4">
                      <div>
                        <h4 className="text-xs font-semibold text-[#141820]/55 uppercase tracking-wide">
                          Surfaces completed
                        </h4>
                        <p className="mt-1.5 text-sm leading-relaxed text-[#141820]/85">
                          {project.surfaces}
                        </p>
                      </div>
                      <div>
                        <h4 className="text-xs font-semibold text-[#141820]/55 uppercase tracking-wide">
                          Coating system
                        </h4>
                        <p className="mt-1.5 text-sm leading-relaxed text-[#141820]/85">
                          {project.coatings}
                        </p>
                      </div>
                    </div>

                    <div className="mt-5 pt-4 border-t border-[#141820]/10 flex flex-wrap gap-x-6 gap-y-3">
                      <Link
                        href={`/projects/${project.slug}`}
                        className="inline-flex items-center gap-2 text-sm font-semibold text-[#1B3B6F] hover:text-[#141820] transition-colors"
                      >
                        View project details
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                      <Link
                        href={getQuoteHref(project)}
                        className="inline-flex items-center gap-2 text-sm font-semibold text-[#1B3B6F] hover:text-[#141820] transition-colors"
                      >
                        Request a similar quote
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
