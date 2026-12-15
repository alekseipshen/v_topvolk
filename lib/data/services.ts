// `hidden: true` keeps the standalone /services/{slug} page (and its city
// combos) live for organic SEO, but excludes the entry from every visible
// list — homepage grid, /services index, footer, "other services" suggestions,
// city pages. Toggle hidden when insurance coverage changes.
export const services = [
  // Featured services (показываются на главной)
  {
    slug: 'general-contracting',
    name: 'General Contracting',
    title: 'General Contracting',
    description: 'Comprehensive construction project management from planning to completion. Licensed contractor for residential and commercial projects.',
    image: '/assets/services/general-contracting.jpg',
    services: ['Project management', 'Budget planning', 'Permit acquisition', 'Quality control']
  },
  {
    slug: 'bathroom-remodel',
    name: 'Bathroom Remodel',
    title: 'Bathroom Remodeling',
    description: 'Transform your bathroom into a modern, functional space. From small updates to complete renovations with premium fixtures and finishes.',
    image: '/assets/services/bathroom-remodel.jpg',
    services: ['Shower and bathtub installation', 'Tile work', 'Vanity installation', 'Plumbing updates']
  },
  {
    slug: 'kitchen-remodel',
    name: 'Kitchen Remodel',
    title: 'Kitchen Remodeling',
    description: 'Complete kitchen renovation services including cabinets, countertops, appliances, and layout optimization for maximum functionality.',
    image: '/assets/services/kitchen-remodel.jpg',
    services: ['Cabinet installation', 'Countertop replacement', 'Appliance installation', 'Backsplash installation']
  },
  {
    slug: 'deck-installation',
    name: 'Deck Installation',
    title: 'Deck & Patio Construction',
    description: 'Professional deck construction using premium materials. We design and build custom decks that enhance your outdoor living space.',
    image: '/assets/services/deck-installation.jpg',
    services: ['Custom deck design', 'Composite and wood decking', 'Railing installation', 'Pergola construction']
  },
  {
    slug: 'basement-finishing',
    name: 'Basement Finishing',
    title: 'Basement Finishing',
    description: 'Transform your basement into a functional living space. Complete basement remodeling with waterproofing and insulation.',
    image: '/assets/services/basement-finishing.jpg',
    services: ['Basement framing', 'Insulation', 'Drywall installation', 'Flooring']
  },
  {
    slug: 'home-additions',
    name: 'Home Additions',
    title: 'Home Additions',
    description: 'Expand your living space with custom home additions. Room additions, second stories, and structural expansions.',
    image: '/assets/services/home-additions.jpg',
    services: ['Room additions', 'Second story additions', 'Sunroom construction', 'Garage additions'],
    hidden: true
  },

  // Additional services
  // Visible again (2026-09): dedicated ADU section lives at
  // app/services/adu-construction/page.tsx; content in lib/data/adu.ts.
  {
    slug: 'adu-construction',
    name: 'ADU Construction',
    title: 'ADU & Backyard Cottages',
    description: 'Detached backyard cottages (DADU), attached units, garage and basement conversions. Design, permits and construction for rental income or family housing.',
    image: '/assets/services/adu-construction.jpg',
    services: ['Detached ADU (DADU) construction', 'Attached ADU & basement units', 'Garage conversions', 'Design, permits & utility connections']
  },
  {
    slug: 'flooring-installation',
    name: 'Flooring Installation',
    title: 'Flooring Installation',
    description: 'Expert installation of hardwood, laminate, tile, and vinyl flooring. Professional preparation and precise installation.',
    image: '/assets/services/flooring-installation.jpg',
    services: ['Hardwood flooring', 'Laminate flooring', 'Tile flooring', 'Vinyl flooring']
  },
  {
    slug: 'roofing',
    name: 'Roofing',
    title: 'Roofing',
    description: 'Professional roofing installation, repair, and replacement. Shingle, metal, and flat roofing services.',
    image: '/assets/services/roofing.jpg',
    services: ['Roof installation', 'Roof repair', 'Gutter installation', 'Roof inspection'],
    hidden: true
  },
  {
    // Plumbing and electrical (2026-12-15, owner's request): TopVolk is a general
    // contractor and does not advertise trade work itself. These pages describe
    // coordination: licensed subcontractors do the trade work and its permits,
    // TopVolk schedules them and does the drywall, paint and finish around it.
    slug: 'plumbing',
    name: 'Plumbing Coordination',
    title: 'Plumbing Coordination for Remodels',
    description: 'Plumbing for your remodel, coordinated in one project: the plumbing work and its permit are handled by licensed plumbing subcontractors, and TopVolk schedules them and finishes the walls, tile and paint around the new lines.',
    image: '/assets/services/plumbing.jpg',
    services: ['Licensed plumbing subcontractor scheduled into your remodel', 'Plumbing permit and inspections coordinated with the build', 'Opening and closing walls and floors for new lines', 'Drywall, tile and paint after the plumbing work'],
    hidden: true
  },
  {
    slug: 'electrical',
    name: 'Electrical Coordination',
    title: 'Electrical Coordination for Remodels',
    description: 'Electrical for your remodel, coordinated in one project: wiring, panels and electrical permits are handled by licensed electrical subcontractors, and TopVolk schedules them and repairs the drywall, paint and finish after the electricians.',
    image: '/assets/services/electrical.jpg',
    services: ['Licensed electrical subcontractor scheduled into your remodel', 'Electrical permit and inspections coordinated with the build', 'Drywall patching after rough-in and wiring', 'Paint and finish so the room is ready to use'],
    hidden: true
  },
  {
    // HVAC (2026-12-15, owner's request): same as plumbing and electrical, coordination
    // only. Licensed HVAC subcontractors install the equipment and ducts and handle the
    // mechanical permit; TopVolk schedules them and does the framing, drywall and finish.
    slug: 'hvac',
    name: 'HVAC Coordination',
    title: 'HVAC Coordination for Remodels',
    description: 'Heating and cooling for your remodel, coordinated in one project: heat pumps, mini-splits, ductwork and the mechanical permit are handled by licensed HVAC subcontractors, and TopVolk schedules them and does the framing, drywall, paint and finish around the new system.',
    image: '/assets/services/hvac.jpg',
    services: ['Licensed HVAC subcontractor scheduled into your remodel', 'Mechanical permit and inspections coordinated with the build', 'Framing chases and soffits for new ductwork and line sets', 'Drywall, paint and finish after the HVAC work'],
    hidden: true
  },
  {
    slug: 'painting',
    name: 'Painting',
    title: 'Interior & Exterior Painting',
    description: 'Complete painting services for homes and commercial buildings. High-quality paints and professional preparation.',
    image: '/assets/services/painting.jpg',
    services: ['Interior painting', 'Exterior painting', 'Cabinet painting', 'Deck staining']
  },
  {
    slug: 'tile-installation',
    name: 'Tile Installation',
    title: 'Tile Installation',
    description: 'Professional tile installation for floors, walls, backsplashes, and showers. Custom tile work with precision.',
    image: '/assets/services/tile-installation.jpg',
    services: ['Floor tile installation', 'Wall tile installation', 'Backsplash tile', 'Shower tile']
  },
  {
    slug: 'concrete-work',
    name: 'Concrete Work',
    title: 'Concrete Work',
    description: 'Concrete foundations, driveways, patios, and walkways. Professional concrete pouring and finishing.',
    image: '/assets/services/concrete-work.jpg',
    services: ['Foundation concrete', 'Driveway installation', 'Patio concrete', 'Walkway construction'],
    hidden: true
  },
  {
    slug: 'carpentry',
    name: 'Carpentry',
    title: 'Carpentry',
    description: 'Custom carpentry services including trim work, cabinetry, and built-in furniture.',
    image: '/assets/services/carpentry.jpg',
    services: ['Custom cabinetry', 'Trim installation', 'Built-in furniture', 'Wood repairs']
  },
  {
    slug: 'window-installation',
    name: 'Window Installation',
    title: 'Window Installation',
    description: 'Energy-efficient window installation and replacement. Vinyl, wood, and composite windows.',
    image: '/assets/services/window-installation.jpg',
    services: ['Window replacement', 'New window installation', 'Window frame repair', 'Weatherproofing']
  },
  {
    slug: 'door-installation',
    name: 'Door Installation',
    title: 'Door Installation',
    description: 'Interior and exterior door installation. Entry doors, patio doors, and garage doors.',
    image: '/assets/services/door-installation.jpg',
    services: ['Entry door installation', 'Interior door replacement', 'Patio door installation', 'Garage door installation']
  },
  {
    slug: 'siding',
    name: 'Siding',
    title: 'Siding',
    description: 'Exterior siding installation and replacement. Vinyl, fiber cement, and wood siding options.',
    image: '/assets/services/siding.jpg',
    services: ['Vinyl siding', 'Fiber cement siding', 'Wood siding', 'Siding repair'],
    hidden: true
  },
  {
    slug: 'landscaping',
    name: 'Landscaping',
    title: 'Landscaping',
    description: 'Professional landscaping services to enhance your outdoor space. Design, installation, and maintenance.',
    image: '/assets/services/landscaping.jpg',
    services: ['Landscape design', 'Plant installation', 'Irrigation systems', 'Lawn installation'],
    hidden: true
  },
  {
    slug: 'fence-installation',
    name: 'Fence Installation',
    title: 'Fence Installation',
    description: 'Custom fence installation for privacy, security, and aesthetics. Wood, vinyl, and metal fencing.',
    image: '/assets/services/fence-installation.jpg',
    services: ['Wood fence installation', 'Vinyl fence installation', 'Chain link fence', 'Fence repair']
  },
  {
    slug: 'drywall-installation',
    name: 'Drywall Installation',
    title: 'Drywall Installation',
    description: 'Professional drywall installation, repair, and finishing. Smooth walls and ceilings for any project.',
    image: '/assets/services/drywall-installation.jpg',
    services: ['Drywall hanging', 'Drywall finishing', 'Texture application', 'Drywall repair']
  },
  {
    slug: 'waterproofing',
    name: 'Waterproofing',
    title: 'Waterproofing',
    description: 'Basement and foundation waterproofing to prevent water damage and moisture issues.',
    image: '/assets/services/waterproofing.jpg',
    services: ['Basement waterproofing', 'Foundation waterproofing', 'Sump pump installation', 'Drainage systems'],
    hidden: true
  },
  {
    slug: 'foundation-repair',
    name: 'Foundation Repair',
    title: 'Foundation Repair',
    description: 'Foundation crack repair, leveling, and stabilization. Expert foundation repair services.',
    image: '/assets/services/foundation-repair.jpg',
    services: ['Foundation crack repair', 'Foundation leveling', 'Pier installation', 'Foundation waterproofing'],
    hidden: true
  },
  {
    slug: 'garage-construction',
    name: 'Garage Construction',
    title: 'Garage Construction',
    description: 'New garage construction and detached garage building. Complete garage construction services.',
    image: '/assets/services/garage-construction.jpg',
    services: ['Attached garage construction', 'Detached garage building', 'Garage conversion', 'Garage finishing']
  },
  {
    slug: 'demolition',
    name: 'Demolition',
    title: 'Demolition',
    description: 'Safe and efficient demolition services for renovations and new construction projects.',
    image: '/assets/services/demolition.jpg',
    services: ['Interior demolition', 'Exterior demolition', 'Selective demolition', 'Debris removal'],
    hidden: true
  },
  {
    slug: 'handyman-services',
    name: 'Handyman Services',
    title: 'Handyman Services',
    description: 'General handyman services for small repairs, maintenance, and home improvement projects.',
    image: '/assets/services/handyman-services.jpg',
    services: ['Small repairs', 'Furniture assembly', 'Fixture installation', 'Maintenance work']
  },
  {
    slug: 'power-washing',
    name: 'Power Washing',
    title: 'Power Washing',
    description: 'Exterior cleaning services including power washing for decks, siding, driveways, and patios.',
    image: '/assets/services/power-washing.jpg',
    services: ['Deck power washing', 'Siding cleaning', 'Driveway cleaning', 'Patio cleaning']
  },
  {
    slug: 'insulation',
    name: 'Insulation',
    title: 'Insulation',
    description: 'Energy-efficient insulation installation for walls, attics, and crawl spaces.',
    image: '/assets/services/insulation.jpg',
    services: ['Attic insulation', 'Wall insulation', 'Crawl space insulation', 'Spray foam insulation']
  },
  {
    slug: 'framing',
    name: 'Framing',
    title: 'Framing',
    description: 'Structural framing for new construction and home additions. Expert wood and metal framing.',
    image: '/assets/services/framing.jpg',
    services: ['Wall framing', 'Roof framing', 'Floor framing', 'Steel framing'],
    hidden: true
  }
];

export const visibleServices = services.filter((s) => !('hidden' in s) || !s.hidden);
export const featuredServices = visibleServices.slice(0, 6);
