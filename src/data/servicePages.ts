import type {FaqItem} from './businessInfo';

export interface ServicePageData {
  slug: string;
  route?: string;
  quoteScope?: 'Interior' | 'Exterior' | 'Interior & Exterior';
  title: string;
  h1: string;
  description: string;
  eyebrow: string;
  intro: string;
  heroImage?: string;
  heroImageAlt?: string;
  relatedServiceLink?: {
    href: string;
    label: string;
  };
  serviceGuide?: {
    exampleAreas: string;
    typicalDuration: string;
    scopeAndMaterials: string;
  };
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
    heroImage: '/images/services/interior-ceiling-painting.jpg',
    heroImageAlt:
      'Jafi painter rolling fresh white paint onto an interior ceiling',
    serviceGuide: {
      exampleAreas: 'Brighton / Camberwell',
      typicalDuration: '4-6 days',
      scopeAndMaterials:
        'High ceilings, heritage cornices and Dulux Wash&Wear low-VOC paint.',
    },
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
      {
        id: 'interior-room-emptying',
        category: 'Preparation',
        question: 'Do I need to empty a room before painting?',
        answer:
          'Furniture, access and protection requirements are discussed before work begins. The quote should make clear which areas need to be cleared and how remaining items will be protected.',
      },
      {
        id: 'interior-ceilings-trims',
        category: 'Preparation',
        question: 'Can ceilings, doors and skirting boards be painted too?',
        answer:
          'Yes. Ceilings, doors, frames and skirting boards can be included in the scope. Each surface is assessed and the preparation and finish are confirmed in the quote.',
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
    heroImage: '/images/services/exterior-painting-team.jpg',
    heroImageAlt:
      'Jafi painters preparing and painting the exterior of a house',
    serviceGuide: {
      exampleAreas: 'Hawthorn / Essendon',
      typicalDuration: '1-2 weeks',
      scopeAndMaterials:
        'Weatherboard preparation and sanding with a three-coat Dulux Weathershield system.',
    },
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
      {
        id: 'exterior-weatherboards-render',
        category: 'Preparation',
        question: 'Do you paint weatherboards and rendered walls?',
        answer:
          'Both can be included in an exterior painting project. The surface condition is inspected first so the suitable repairs, primer and coating system can be confirmed.',
      },
      {
        id: 'exterior-peeling',
        category: 'Preparation',
        question: 'Can new paint go straight over peeling exterior paint?',
        answer:
          'Loose or peeling paint needs to be addressed during preparation rather than simply covered. The amount of scraping, repair and priming required depends on the surface condition.',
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
    heroImage: '/images/services/commercial-fitout.jpg',
    heroImageAlt:
      'Commercial office interior prepared for a painting fit-out',
    serviceGuide: {
      exampleAreas: 'Melbourne CBD / Docklands',
      typicalDuration: '1-3 weeks',
      scopeAndMaterials:
        'High-reach scissor-lift work and low-odour commercial acrylic.',
    },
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
      {
        id: 'commercial-occupied-site',
        category: 'Quotes & Pricing',
        question: 'Can painting be planned while a business remains open?',
        answer:
          'Where practical, work can be planned by area or stage around operating hours and access. The site conditions, work zones and schedule need to be agreed before the project starts.',
      },
      {
        id: 'commercial-high-access',
        category: 'Quotes & Pricing',
        question: 'How are high-reach painting areas included in a quote?',
        answer:
          'High areas are assessed with the site access and work requirements. Any required access equipment and the affected areas should be confirmed in the project scope and written quote.',
      },
    ],
  },
  'house-painters-melbourne': {
    slug: 'house-painters-melbourne',
    route: '/house-painters-melbourne',
    quoteScope: 'Interior & Exterior',
    title: 'House Painters Melbourne | Jafi Painters',
    h1: 'House Painters in Melbourne',
    description:
      'Melbourne house painters for interior, exterior and residential repainting. Ask about preparation, coatings and a free on-site quote.',
    eyebrow: 'House Painters · Melbourne',
    intro:
      'Jafi Painters Group provides careful house painting across Melbourne, with preparation, coating selection and daily work planning matched to the property and its surfaces.',
    heroImage: '/images/services/house-painters/hero.jpeg',
    heroImageAlt:
      'Painters applying a fresh exterior finish to a Melbourne family home',
    includedTitle: 'What a Melbourne house painting service can include',
    included: [
      'Interior walls, ceilings, doors, frames and trim',
      'Exterior walls, weatherboards, render, fascia and eaves',
      'Surface repairs, sanding, priming and protection before coating',
      'Clear preparation and coating recommendations after inspection',
    ],
    surfacesTitle: 'Common house painting surfaces',
    surfaces: [
      'Plasterboard walls and ceilings',
      'Timber doors, frames and weatherboards',
      'Rendered and masonry exterior walls',
      'Fascia, eaves, pergolas and trim',
    ],
    preparationTitle: 'How house painting preparation is handled',
    preparation: [
      'Inspect the property, surfaces and existing coating condition',
      'Protect floors, furniture, fixtures and adjoining finishes',
      'Repair, fill, clean and prime surfaces as the substrate requires',
      'Apply the agreed coating system and complete a final inspection',
    ],
    quoteSteps: [
      'Describe the rooms, exterior areas and visible surface concerns',
      'Arrange a free on-site measure and scope inspection',
      'Confirm the preparation, coating system and written quote',
    ],
    relatedProjectIds: ['project-01', 'project-02', 'project-05'],
    faqs: [
      {
        id: 'house-painters-quote',
        category: 'Quotes & Pricing',
        question: 'How is a house painting quote prepared?',
        answer:
          'A quote is based on the areas, surface condition, preparation, access and coating system. A free on-site inspection confirms the scope before a written quote is provided.',
      },
      {
        id: 'house-painters-occupied',
        category: 'Quotes & Pricing',
        question: 'Can a house be painted while it is occupied?',
        answer:
          'Yes. The work can be staged around daily routines, access and furniture movement. The practical sequence should be agreed before work begins.',
      },
      {
        id: 'house-painters-preparation',
        category: 'Preparation',
        question: 'Why is preparation important for house painting?',
        answer:
          'Preparation helps coatings adhere evenly and improves the final finish. It can include cleaning, repairs, sanding, filling, masking and priming.',
      },
    ],
  },
  'residential-painting-melbourne': {
    slug: 'residential-painting-melbourne',
    route: '/residential-painting-melbourne',
    quoteScope: 'Interior & Exterior',
    title: 'Residential Painting Melbourne | Jafi Painters',
    h1: 'Residential Painting in Melbourne',
    description:
      'Residential painting in Melbourne for occupied homes, renovations, apartments and pre-sale refreshes. Request a free on-site quote.',
    eyebrow: 'Residential Painting · Melbourne',
    intro:
      'Residential painting should fit the way a household uses its property. Jafi Painters Group plans protection, preparation and coating work around occupied homes, renovations and practical access requirements.',
    heroImage: '/images/services/residential-painting/hero.jpeg',
    heroImageAlt:
      'Painters refreshing the interior walls of an occupied home',
    includedTitle: 'What residential painting can include',
    included: [
      'Whole-home or room-by-room interior repainting',
      'Exterior refreshes, weatherboards, render and trim',
      'Pre-sale painting and renovation touch-ups',
      'Daily protection and tidy work-area pack-down',
    ],
    surfacesTitle: 'Common residential surfaces',
    surfaces: [
      'Living areas, bedrooms, kitchens and hallways',
      'Ceilings, doors, frames, skirting and architraves',
      'Weatherboards, render and exterior timber',
      'Fences, pergolas and selected outdoor surfaces',
    ],
    preparationTitle: 'How residential preparation is handled',
    preparation: [
      'Discuss rooms, surfaces, timing and household access',
      'Protect floors, furniture, fixtures and adjoining areas',
      'Repair, fill, sand, clean and prime where required',
      'Complete the agreed coating system and final room check',
    ],
    quoteSteps: [
      'Share the property type, rooms and preferred timing',
      'Arrange a free on-site inspection and measure',
      'Confirm the scope, coating system and written quote',
    ],
    relatedProjectIds: ['project-01', 'project-03', 'project-05'],
    faqs: [
      {
        id: 'residential-quote',
        category: 'Quotes & Pricing',
        question: 'What should I provide for a residential painting quote?',
        answer:
          'Provide the property type, rooms or exterior areas, surface condition and preferred timing. An on-site inspection confirms the preparation and final scope.',
      },
      {
        id: 'residential-renovation',
        category: 'Preparation',
        question: 'Can painting be included in a home renovation?',
        answer:
          'Yes. Painting can be staged after plastering, carpentry or other surface work. The sequence should be coordinated so coatings are applied to finished, ready surfaces.',
      },
      {
        id: 'residential-pre-sale',
        category: 'Quotes & Pricing',
        question: 'Can painting help prepare a house for sale?',
        answer:
          'A targeted repaint can refresh key rooms and visible surfaces. The most useful scope depends on the property condition and the areas buyers will notice first.',
      },
    ],
  },
  'epoxy-flooring-melbourne': {
    slug: 'epoxy-flooring-melbourne',
    route: '/services/epoxy-flooring-melbourne',
    quoteScope: 'Interior & Exterior',
    title: 'Epoxy Flooring Melbourne | Jafi Painters',
    h1: 'Epoxy Flooring in Melbourne',
    description:
      'Epoxy flooring in Melbourne for garages, workshops, commercial floors and selected renovation projects. Ask about preparation and a free quote.',
    eyebrow: 'Epoxy Flooring · Melbourne',
    intro:
      'Epoxy flooring depends on correct substrate preparation and a system matched to traffic, moisture and intended use. Jafi Painters Group can assess the floor and recommend a suitable coating scope.',
    heroImage: '/images/services/epoxy-flooring/hero.jpeg',
    heroImageAlt:
      'Painters preparing a commercial concrete floor for an epoxy coating',
    serviceGuide: {
      exampleAreas: 'Fitzroy / Brunswick',
      typicalDuration: '3-4 days',
      scopeAndMaterials:
        'Diamond grinding, metallic two-pack epoxy and UV-resistant topcoat.',
    },
    relatedServiceLink: {
      href: '/services/epoxy-flake-flooring-melbourne',
      label: 'Looking for a decorative flake finish?',
    },
    includedTitle: 'What an epoxy flooring service can include',
    included: [
      'Floor condition and moisture assessment before coating',
      'Grinding, cleaning and repair of suitable concrete surfaces',
      'Primer, build coats and selected topcoat systems',
      'Garage, workshop, storage and commercial floor applications',
    ],
    surfacesTitle: 'Common epoxy flooring applications',
    surfaces: [
      'Residential garages and storage areas',
      'Workshops and utility rooms',
      'Retail and commercial floor areas',
      'Selected concrete renovation surfaces',
    ],
    preparationTitle: 'How epoxy floor preparation is handled',
    preparation: [
      'Inspect cracks, coatings, contamination and moisture risk',
      'Prepare the concrete by grinding or other suitable methods',
      'Repair defects and remove dust or loose material',
      'Apply the agreed epoxy system under suitable conditions',
    ],
    quoteSteps: [
      'Describe the floor area, existing coating and intended use',
      'Arrange an on-site assessment of condition and access',
      'Confirm the preparation, system and written quote',
    ],
    relatedProjectIds: [
      'epoxy-flooring-project',
      'epoxy-flake-flooring-project',
    ],
    faqs: [
      {
        id: 'epoxy-assessment',
        category: 'Preparation',
        question: 'What needs to be assessed before epoxy flooring?',
        answer:
          'The floor should be checked for moisture, contamination, cracks, old coatings and the intended traffic. The assessment determines whether preparation and a suitable system can proceed.',
      },
      {
        id: 'epoxy-garage',
        category: 'Preparation',
        question: 'Can epoxy flooring be used in a garage?',
        answer:
          'Epoxy systems are commonly considered for garages, but the floor condition and intended use must be assessed before selecting the coating system.',
      },
      {
        id: 'epoxy-preparation',
        category: 'Preparation',
        question: 'Why is concrete preparation critical for epoxy flooring?',
        answer:
          'Epoxy needs a clean, sound and properly profiled surface. Grinding, repairs and dust removal help the coating adhere and perform as intended.',
      },
      {
        id: 'epoxy-cracks',
        category: 'Preparation',
        question: 'Can epoxy flooring be applied over cracks or an old coating?',
        answer:
          'Cracks and existing coatings need to be assessed before work. Repairs or coating removal may be required, depending on the condition and suitability of the concrete.',
      },
      {
        id: 'epoxy-return-to-use',
        category: 'Preparation',
        question: 'When can the floor be used after epoxy is applied?',
        answer:
          'Return-to-use timing depends on the selected coating system and site conditions. The expected cure time and when the floor can take foot or vehicle traffic should be confirmed before work begins.',
      },
    ],
  },
  'epoxy-flake-flooring-melbourne': {
    slug: 'epoxy-flake-flooring-melbourne',
    route: '/services/epoxy-flake-flooring-melbourne',
    quoteScope: 'Interior & Exterior',
    title: 'Epoxy Flake Flooring Melbourne | Jafi Painters',
    h1: 'Epoxy Flake Flooring in Melbourne',
    description:
      'Epoxy flake flooring in Melbourne for garages, workshops and selected concrete floors. Ask about preparation and a free quote.',
    eyebrow: 'Epoxy Flake Flooring · Melbourne',
    intro:
      'Epoxy flake flooring combines prepared concrete with a decorative flake finish and protective coating. The floor condition, intended use and suitable system are assessed before work begins.',
    heroImage: '/images/services/epoxy-flake-flooring/hero.jpeg',
    heroImageAlt:
      'Painter applying a decorative epoxy flake finish to a residential garage floor',
    serviceGuide: {
      exampleAreas: 'Point Cook / Berwick',
      typicalDuration: '2-3 days',
      scopeAndMaterials:
        'Double-garage concrete preparation, full-broadcast flake and polyaspartic seal.',
    },
    relatedServiceLink: {
      href: '/services/epoxy-flooring-melbourne',
      label: 'Explore standard epoxy flooring',
    },
    includedTitle: 'What an epoxy flake flooring service can include',
    included: [
      'Floor condition and moisture assessment before coating',
      'Concrete grinding, cleaning and repair where required',
      'Decorative flake application with a suitable protective finish',
      'Garage, workshop and selected commercial floor applications',
    ],
    surfacesTitle: 'Common epoxy flake flooring applications',
    surfaces: [
      'Residential garages and storage areas',
      'Workshops and utility rooms',
      'Selected commercial concrete floors',
      'Concrete floors suited to a decorative flake finish',
    ],
    preparationTitle: 'How epoxy flake preparation is handled',
    preparation: [
      'Inspect the concrete for cracks, contamination and moisture risk',
      'Grind and clean the floor to prepare a sound coating surface',
      'Repair defects and remove dust or loose material',
      'Apply the agreed flake and protective coating system',
    ],
    quoteSteps: [
      'Describe the floor area, existing coating and intended use',
      'Arrange an on-site assessment of condition and access',
      'Confirm the preparation, flake finish and written quote',
    ],
    relatedProjectIds: ['epoxy-flake-flooring-project'],
    faqs: [
      {
        id: 'epoxy-flake-assessment',
        category: 'Preparation',
        question: 'What needs to be checked before epoxy flake flooring?',
        answer:
          'The concrete should be assessed for moisture, cracks, contamination, old coatings and intended use. The assessment helps confirm whether the floor is suitable and what preparation is needed.',
      },
      {
        id: 'epoxy-flake-garage',
        category: 'Preparation',
        question: 'Can epoxy flake flooring be used in a garage?',
        answer:
          'It can be considered for suitable garage floors. The concrete condition, access and intended traffic should be assessed before selecting a coating system.',
      },
      {
        id: 'epoxy-flake-maintenance',
        category: 'Preparation',
        question: 'How is an epoxy flake floor maintained?',
        answer:
          'Maintenance depends on the selected system and use. Follow the coating supplier’s care guidance and confirm cleaning requirements when the system is quoted.',
      },
      {
        id: 'epoxy-flake-colours',
        category: 'Preparation',
        question: 'Can I choose the colour blend for the decorative flakes?',
        answer:
          'Available flake blends depend on the selected flooring system. Confirm the available options and chosen finish as part of the project scope before application.',
      },
      {
        id: 'epoxy-flake-cracks',
        category: 'Preparation',
        question: 'Will a flake coating repair cracks in the concrete?',
        answer:
          'A decorative flake coating is not a substitute for concrete repairs. Cracks and other defects should be assessed, and any required repairs agreed before the coating is applied.',
      },
    ],
  },
  'renovation-painting-melbourne': {
    slug: 'renovation-painting-melbourne',
    route: '/services/renovation-painting-melbourne',
    quoteScope: 'Interior & Exterior',
    title: 'Renovation Painting Melbourne | Jafi Painters',
    h1: 'Renovation Painting in Melbourne',
    description:
      'Renovation painting in Melbourne for updated rooms, repairs, extensions and whole-property refreshes. Ask for a free on-site quote.',
    eyebrow: 'Renovation Painting · Melbourne',
    intro:
      'Renovation painting brings fresh finishes to completed building work. Jafi Painters Group coordinates surface readiness, protection and coating sequence so paint is applied after the relevant trades have finished.',
    heroImage: '/images/services/renovation-painting/hero.jpeg',
    heroImageAlt:
      'Painters applying finishes to walls during a commercial interior renovation',
    serviceGuide: {
      exampleAreas: 'South Yarra / Richmond',
      typicalDuration: '5-8 days',
      scopeAndMaterials:
        'Office partition skim-coating, plaster repair and matte finish.',
    },
    includedTitle: 'What renovation painting can include',
    included: [
      'New and repaired plasterboard surfaces',
      'Walls, ceilings, doors, frames and trim after renovation work',
      'Feature areas, colour changes and finish upgrades',
      'Protection and staged access around other trades',
    ],
    surfacesTitle: 'Common renovation painting surfaces',
    surfaces: [
      'New and repaired plasterboard',
      'Kitchen, living and bedroom walls',
      'Doors, frames, skirting and architraves',
      'Updated exterior surfaces and trims',
    ],
    preparationTitle: 'How renovation preparation is handled',
    preparation: [
      'Confirm that plastering, carpentry and repairs are complete',
      'Protect new fixtures, floors and completed joinery',
      'Patch, sand, clean and prime surfaces as required',
      'Apply the agreed coating system in the correct sequence',
    ],
    quoteSteps: [
      'Describe the renovation stage, rooms and completed trades',
      'Arrange an on-site inspection for surface readiness',
      'Confirm preparation, coatings and the written quote',
    ],
    relatedProjectIds: [
      'project-01',
      'project-03',
      'project-05',
      'barber-salon-renovation-project',
    ],
    faqs: [
      {
        id: 'renovation-stage',
        category: 'Preparation',
        question: 'When should painting happen during a renovation?',
        answer:
          'Painting should follow completed plastering, repairs and relevant carpentry work. The sequence should leave surfaces clean, dry and ready for preparation.',
      },
      {
        id: 'renovation-new-plaster',
        category: 'Preparation',
        question: 'Does new plaster need special preparation?',
        answer:
          'New plaster commonly needs suitable drying, sanding and priming before topcoats. The exact preparation depends on the substrate and coating system.',
      },
      {
        id: 'renovation-quote',
        category: 'Quotes & Pricing',
        question: 'What information is needed for a renovation quote?',
        answer:
          'Provide the renovation stage, rooms or surfaces, completed trades and any repairs or colour requirements. An on-site inspection confirms readiness and scope.',
      },
      {
        id: 'renovation-trade-sequence',
        category: 'Preparation',
        question: 'Can painting be staged around other renovation trades?',
        answer:
          'The painting sequence can be discussed around access and other trades. Each area should be ready for preparation and protected from follow-on work before its finish coats are applied.',
      },
      {
        id: 'renovation-plaster',
        category: 'Preparation',
        question: 'Do new plaster surfaces need to dry before painting?',
        answer:
          'Yes. New plaster needs to be suitably dry and ready for preparation before priming and painting. Readiness is checked as part of confirming the work sequence.',
      },
    ],
  },
};

export function getServicePageData(slug: string): ServicePageData | null {
  return SERVICE_PAGES[slug] ?? null;
}
