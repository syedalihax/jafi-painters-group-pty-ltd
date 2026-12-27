import type {MetadataRoute} from 'next';
import {PROJECTS} from '../data/businessInfo';
import {SITE_URL} from '../lib/site';

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const pages = [
    {path: '/', changeFrequency: 'monthly', priority: 1},
    {path: '/services', changeFrequency: 'monthly', priority: 0.9},
    {
      path: '/services/interior-painting',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      path: '/services/exterior-painting',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      path: '/services/commercial-painting',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      path: '/house-painters-melbourne',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      path: '/residential-painting-melbourne',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      path: '/services/epoxy-flooring-melbourne',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      path: '/services/epoxy-flake-flooring-melbourne',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      path: '/services/renovation-painting-melbourne',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {path: '/projects', changeFrequency: 'monthly', priority: 0.8},
    {path: '/about', changeFrequency: 'yearly', priority: 0.6},
    {path: '/faqs', changeFrequency: 'monthly', priority: 0.6},
    {path: '/contact', changeFrequency: 'yearly', priority: 0.7},
  ] as const;

  const staticPages = pages.map(({path, changeFrequency, priority}) => ({
    url: new URL(path, SITE_URL).href,
    lastModified,
    changeFrequency,
    priority,
  }));

  const projectPages = PROJECTS.map((project) => ({
    url: new URL(`/projects/${project.slug}`, SITE_URL).href,
    lastModified,
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }));

  return [...staticPages, ...projectPages];
}
