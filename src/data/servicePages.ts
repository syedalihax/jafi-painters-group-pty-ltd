import type {FaqItem} from './businessInfo';

export interface ServicePageData {
  slug: string;
  title: string;
  h1: string;
  description: string;
  eyebrow: string;
  intro: string;
  includedTitle: string;
  included: string[];
  surfacesTitle: string;
  surfaces: string[];
  preparationTitle: string;
  preparation: string[];
  quoteSteps: string[];
  relatedProjectIds: string[];
  faqs: FaqItem[];
}

export const SERVICE_PAGES: Record<string, ServicePageData> = {
  'interior-painting': {
    slug: 'interior-painting',
    title: 'Interior Painters Melbourne | Jafi Painters',
    h1: 'Interior Painting in Melbourne',
    description:
      'Interior painting in Melbourne for walls, ceilings, doors and trim. Ask about preparation, coating choices and a free on-site quote.',
    eyebrow: 'Interior Painting · Melbourne',
    intro:
      'A careful interior repaint starts with protecting the room, repairing the surface and choosing finishes that suit how the space is used. Jafi Painters Group plans each Melbourne interior project around access, room condition and the desired final finish.',
    includedTitle: 'What an interior painting service can include',
    included: [
      'Floor, furniture and joinery protection before preparation begins',
      'Plaster patching, gap filling and sanding between coats',
      'Walls, ceilings, doors, frames, architraves and skirting boards',
      'Low-sheen, matt and satin finish selection for each surface',
    ],
    surfacesTitle: 'Common Melbourne interior surfaces',
    surfaces: [
      'Plasterboard walls and ceilings',
      'Timber doors, frames and trim',
      'Kitchen and living-area walls',
      'Bedrooms, hallways and stairwells',
    ],
    preparationTitle: 'How interior preparation is handled',
    preparation: [
      'Inspect cracks, damage, stains and previous coatings',
      'Mask floors, cabinetry, fixtures and adjacent finishes',
      'Repair, fill and sand defects before applying primer or topcoat',
      'Apply the agreed coating system and complete a final room check',
    ],
    quoteSteps: [
      'Share the rooms, surfaces and approximate property type',
      'Arrange a free on-site inspection for the scope and access conditions',
      'Confirm the preparation, coating system and written quote before work starts',
    ],
    relatedProjectIds: ['project-01', 'project-03', 'project-05'],
    faqs: [
      {
        id: 'interior-quote',
        category: 'Quotes & Pricing',
        question: 'How is an interior painting quote prepared?',
        answer:
          'The quote is based on the rooms, surfaces, current condition, preparation required and access. A free on-site inspection is used to confirm the scope before a written quote is provided.',
      },
      {
        id: 'interior-preparation',
        category: 'Preparation',
        question: 'Do walls need to be prepared before painting?',
        answer:
          'Most interior projects need some preparation. This can include patching, filling gaps, sanding rough areas, cleaning, masking and applying primer where the surface requires it.',
      },
      {
        id: 'interior-occupied',
        category: 'Quotes & Pricing',
        question: 'Can interior painting be completed in an occupied home?',
        answer:
          'Yes, occupied homes can be planned around daily routines. The work area, access, furniture movement and daily pack-down should be agreed before the project starts.',
      },
      {
        id: 'interior-finishes',
        category: 'Preparation',
        question: 'Which interior paint finish should be used?',
        answer:
          'Finish choice depends on the surface and use. Washable low-sheen is commonly used on walls, while satin enamel is often considered for doors and trim.',
      },
      {
        id: 'interior-timing',
        category: 'Quotes & Pricing',
        question: 'How long does an interior repaint take?',
        answer:
          'Timing depends on room count, drying conditions, preparation and coating layers. The schedule should be confirmed in the written quote after the on-site inspection.',
      },
    ],
  },
  'exterior-painting': {
    slug: 'exterior-painting',
    title: 'Exterior Painters Melbourne | Jafi Painters',
    h1: 'Exterior Painting in Melbourne',
    description:
      'Exterior painting in Melbourne for weatherboards, render, brick, fascia and eaves. Ask about surface preparation and a free quote.',
    eyebrow: 'Exterior Painting · Melbourne',
    intro:
      'Melbourne exterior painting needs a coating plan that responds to the substrate, exposure and existing paint condition. Jafi Painters Group focuses on washing, repairs, priming and durable finish coats before any exterior work begins.',
    includedTitle: 'What an exterior painting service can include',
    included: [
      'Pressure washing and mould treatment where required',
      'Loose paint removal, timber repairs and surface preparation',
      'Priming exposed timber, masonry and repaired areas',
      'Exterior walls, fascia, eaves, gutters, trims and pergolas',
    ],
    surfacesTitle: 'Common Melbourne exterior surfaces',
    surfaces: [
      'Weatherboards and timber cladding',
      'Rendered and masonry walls',
      'Brickwork and exterior trims',
      'Fascia, eaves and pergolas',
    ],
    preparationTitle: 'How exterior preparation is handled',
    preparation: [
      'Inspect weather damage, flaking paint, cracks and exposed substrates',
      'Clean and prepare the surface before coating',
      'Prime bare timber or masonry and seal suitable defects',
      'Apply the agreed exterior system in suitable weather conditions',
    ],
    quoteSteps: [
      'Describe the exterior areas and any visible surface damage',
      'Arrange a free on-site inspection for access and substrate condition',
      'Confirm preparation, coating systems and the written quote',
    ],
    relatedProjectIds: ['project-02', 'project-04', 'project-06'],
    faqs: [
      {
        id: 'exterior-quote',
        category: 'Quotes & Pricing',
        question: 'What information is needed for an exterior painting quote?',
        answer:
          'The quote needs the exterior areas, property access, current paint condition and any visible damage. An on-site inspection confirms preparation and coating requirements.',
      },
      {
        id: 'exterior-preparation',
        category: 'Preparation',
        question: 'Why is exterior preparation important?',
        answer:
          'Exterior coatings depend on a clean, stable surface. Washing, removing loose paint, repairing defects and priming exposed substrates help the finish adhere and last.',
      },
      {
        id: 'exterior-weather',
        category: 'Preparation',
        question: 'Can exterior painting be completed in wet weather?',
        answer:
          'Work should be scheduled around suitable weather conditions. Moisture, rain and surface temperature affect preparation and coating performance, so timing is confirmed before work begins.',
      },
      {
        id: 'exterior-substrates',
        category: 'Preparation',
        question: 'Do timber and render need different coatings?',
        answer:
          'Yes. Timber, render, masonry and previously coated surfaces can require different primers and finish systems. The coating plan is selected after inspection.',
      },
      {
        id: 'exterior-timing',
        category: 'Quotes & Pricing',
        question: 'How long does exterior painting take?',
        answer:
          'Duration depends on surface area, preparation, access and weather. A written schedule is provided after the inspection confirms the scope.',
      },
    ],
  },
  'commercial-painting': {
    slug: 'commercial-painting',
    title: 'Commercial Painters Melbourne | Jafi Painters',
    h1: 'Commercial & Strata Painting in Melbourne',
    description:
      'Commercial and strata painting in Melbourne for offices, retail fit-outs and common areas. Ask about scheduling and a free quote.',
    eyebrow: 'Commercial & Strata · Melbourne',
    intro:
      'Commercial painting needs clear access planning, staged work zones and durable coatings. Jafi Painters Group coordinates Melbourne commercial and strata projects around operating hours, tenants and the practical sequence of each area.',
    includedTitle: 'What a commercial painting service can include',
    included: [
      'Staged access planning for occupied workplaces and common areas',
      'Wall, ceiling, corridor, lobby and trim repainting',
      'Surface repairs, preparation and hard-wearing coating systems',
      'Evening or weekend scheduling where the project requires it',
    ],
    surfacesTitle: 'Common Melbourne commercial surfaces',
    surfaces: [
      'Office walls, ceilings and doors',
      'Retail fit-outs and shopfronts',
      'Strata corridors, lobbies and stairwells',
      'High-traffic common areas and trims',
    ],
    preparationTitle: 'How commercial preparation is handled',
    preparation: [
      'Review operating hours, access and work-zone requirements',
      'Protect furniture, fixtures and public areas',
      'Repair, fill, sand and prime surfaces as required',
      'Sequence the coating work to minimise disruption',
    ],
    quoteSteps: [
      'Share the property type, areas and preferred work hours',
      'Arrange a free on-site inspection for access and surface condition',
      'Confirm the staging, coating system and written quote',
    ],
    relatedProjectIds: [],
    faqs: [
      {
        id: 'commercial-quote',
        category: 'Quotes & Pricing',
        question: 'How is a commercial painting quote prepared?',
        answer:
          'The quote considers the property type, areas, surface condition, access, work-hour restrictions and required preparation. A site inspection confirms the scope.',
      },
      {
        id: 'commercial-hours',
        category: 'Quotes & Pricing',
        question: 'Can painting be scheduled outside normal business hours?',
        answer:
          'Where the project requires it, evening or weekend scheduling can be discussed. The available hours and access arrangements must be confirmed before work begins.',
      },
      {
        id: 'commercial-coatings',
        category: 'Preparation',
        question: 'Which coatings suit high-traffic commercial areas?',
        answer:
          'High-traffic areas can require harder-wearing, scuff-resistant systems. The appropriate coating depends on the substrate, traffic and cleaning requirements.',
      },
      {
        id: 'commercial-strata',
        category: 'Quotes & Pricing',
        question: 'Can strata common areas be painted in stages?',
        answer:
          'Yes. Common areas can be staged by floor, zone or access period so residents, tenants and visitors can continue using the property where practical.',
      },
      {
        id: 'commercial-preparation',
        category: 'Preparation',
        question: 'What preparation is required in an occupied commercial property?',
        answer:
          'Preparation may include protection, repairs, cleaning, sanding and priming. The work plan should identify affected areas, access and daily close-down requirements.',
      },
    ],
  },
};

export function getServicePageData(slug: string): ServicePageData | null {
  return SERVICE_PAGES[slug] ?? null;
}
