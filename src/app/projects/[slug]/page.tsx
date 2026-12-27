import type {Metadata} from 'next';
import Link from 'next/link';
import {notFound} from 'next/navigation';
import {ArrowLeft, ArrowRight} from 'lucide-react';
import BeforeAfterSlider from '../../../components/BeforeAfterSlider';
import Footer from '../../../components/Footer';
import Navbar from '../../../components/Navbar';
import {PROJECTS, type ProjectItem} from '../../../data/businessInfo';
import {createPageMetadata} from '../../../lib/site';

interface ProjectPageProps {
  params: Promise<{slug: string}>;
}

function getProject(slug: string): ProjectItem | undefined {
  return PROJECTS.find((project) => project.slug === slug);
}

function getQuoteHref(project: ProjectItem): string {
  const sector = project.category === 'Commercial' ? 'Commercial' : 'Domestic';
  const scope =
    project.category === 'Commercial' ? 'Interior & Exterior' : project.category;

  return `/contact?scope=${encodeURIComponent(scope)}&sector=${encodeURIComponent(
    sector
  )}&note=${encodeURIComponent(`Similar to project: ${project.title}`)}`;
}

export function generateStaticParams() {
  return PROJECTS.map((project) => ({slug: project.slug}));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const {slug} = await params;
  const project = getProject(slug);

  if (!project) {
    return {title: 'Project Not Found'};
  }

  return createPageMetadata(
    `${project.title} | Jafi Painters Group`,
    `${project.summary} ${project.location}. Completed in ${project.duration}.`,
    `/projects/${project.slug}`
  );
}

export default async function ProjectDetailsPage({
  params,
}: ProjectPageProps) {
  const {slug} = await params;
  const project = getProject(slug);

  if (!project) {
    notFound();
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1">
        <section className="bg-[#1B3B6F] text-white py-12 lg:py-16 border-b border-white/10">
          <div className="max-w-[1480px] mx-auto px-3 sm:px-4 lg:px-5">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#D4DFEF] hover:text-white transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              All projects
            </Link>
            <p className="mt-7 text-xs font-semibold text-[#E69F00]">
              {project.category} · {project.location} · {project.duration}
            </p>
            <h1 className="mt-2 max-w-4xl font-display text-3xl sm:text-5xl font-semibold tracking-tight text-white text-balance">
              {project.title}
            </h1>
            <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#D4DFEF]">
              {project.summary}
            </p>
            <Link
              href={getQuoteHref(project)}
              className="mt-6 inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold bg-[#E69F00] text-[#141820] rounded-lg hover:bg-[#CF8F00] transition-colors"
            >
              Request a similar quote
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </section>

        <section className="bg-[#F4F5F7] text-[#141820] py-10 lg:py-14">
          <div className="max-w-[1480px] mx-auto px-3 sm:px-4 lg:px-5">
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 lg:gap-8 items-start">
              <div className="xl:col-span-8">
                <BeforeAfterSlider project={project} />
              </div>

              <div className="xl:col-span-4 space-y-5">
                <section className="bg-white border border-[#141820]/12 rounded-xl p-5 sm:p-6">
                  <h2 className="font-display text-xl font-semibold">
                    Project details
                  </h2>
                  <p className="mt-4 text-xs font-semibold text-[#141820]/55 uppercase tracking-wide">
                    Surfaces completed
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#141820]/85">
                    {project.surfaces}
                  </p>
                  <p className="mt-4 text-xs font-semibold text-[#141820]/55 uppercase tracking-wide">
                    Coating system
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#141820]/85">
                    {project.coatings}
                  </p>
                  <p className="mt-4 text-xs font-semibold text-[#141820]/55 uppercase tracking-wide">
                    Turnaround
                  </p>
                  <p className="mt-1.5 text-sm font-medium text-[#141820]/85">
                    {project.duration}
                  </p>
                </section>

                <Link
                  href="/projects"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#1B3B6F] hover:text-[#141820] transition-colors"
                >
                  Browse all project transformations
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
