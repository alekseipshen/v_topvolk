// Own, source-checked copy for service hubs that otherwise render the shared template
// (about 970 words, 60-78% of sentences identical across hubs, measured 2026-12-10).
// Google had discovered these hubs but never crawled them, while blog posts were crawled
// within days; this file is the test: rewritten hubs vs untouched control hubs
// (window, painting, handyman, ADU). Journal: Clients/TopVolk/SEO/seo-plan.md, 2026-12-10.
// Facts and sources: Clients/TopVolk/Data/hub-facts-garage-tile-2026-12-10.md and
// tub-shower-facts-2026-12-10.md. Prices only where the site already publishes them.
// Company facts allowed: licensed and insured, free on-site estimate, written
// workmanship warranty, $100 per day past the agreed deadline. No project stories,
// counts or years in business.

import { PHONE_DISPLAY } from '@/lib/utils';

export interface HubContent {
  metaTitle: string;
  metaDescription: string;
  heroSubtitle: string;
  heading: string;
  intro: string;
  sections: { heading: string; paragraphs: string[] }[];
  faqs: { question: string; answer: string }[];
}

const hubContent: Record<string, HubContent> = {
  'garage-construction': {
    metaTitle: 'Garage Construction in Seattle & Bellevue: Permits, Setbacks, Attached or Detached',
    metaDescription:
      'Building an attached or detached garage in Seattle, Bellevue or the Eastside: which permit you need, where it can go on the lot, fire separation and EV circuit rules. Free on-site estimate.',
    heroSubtitle: 'Attached and detached garages, garage conversions and finishing • Licensed & Insured • Free on-site estimate',
    heading: 'Planning a Garage in Seattle, Bellevue and the Eastside',
    intro:
      'A new garage is part building project, part zoning question. Before you compare doors and finishes, it helps to know three things: which permit your city asks for, where on the lot a garage is allowed, and what the code requires when the garage is attached to the house. Here is what Seattle and Bellevue say about each.',
    sections: [
      {
        heading: 'Do you need a permit for a garage?',
        paragraphs: [
          'Almost always, yes. Small sheds can skip the building permit, but a garage is not a shed. Seattle exempts only one-story storage buildings of about 120 square feet of roof area on a slab, and Bellevue exempts storage structures under 200 square feet. A one-car garage is already larger than either limit.',
          'In Seattle most new and remodeled garages qualify for the faster subject-to-field-inspection permit if the garage is 750 square feet or less, a single story without a roof deck, has beams spanning 14 feet or less, and the lot is not in an environmentally critical area. The city describes the screening for that permit as taking a few days, and fees are based on the value of the project. Wiring the garage or adding a sink means separate electrical or plumbing permits.',
          'Bellevue and the other Eastside cities take applications through MyBuildingPermit.com. If your lot has a steep slope, a stream buffer or a shared driveway easement, mention it at the first visit, because those are the details that change the permit path.',
        ],
      },
      {
        heading: 'Where a detached garage can go on your lot',
        paragraphs: [
          'In Seattle the usual answer is the back of the lot. The city generally keeps garages out of the front 20 feet and the side 5 feet, and allows them in the rear yard with limits on size and height. If you want the garage close to a side line, expect the city to ask for a setback agreement with your neighbor.',
          'Bellevue is a little more generous with the back of the lot. On a typical lot under 20,000 square feet, a detached garage can sit as close as 5 feet to the rear property line, but it has to respect the same front and side setbacks as your house and stay at least 10 feet back from a street or private road. Height is generally capped at 15 feet, and the garage can take up to a tenth of the lot, so a big garage on a small lot may run into the coverage limit before the setbacks.',
          'The quickest way to check your own lot is a site plan with the house, the property lines and any easements drawn to scale. Bring a copy to the free estimate, or ask for one, so the garage size is realistic before anyone pays for drawings.',
        ],
      },
      {
        heading: 'Attached garage: what the code requires next to the house',
        paragraphs: [
          'When a garage shares a wall or ceiling with living space, the residential code treats that wall as a fire separation. The garage side needs at least 1/2-inch gypsum board, and if there are bedrooms or other living space above the garage, the ceiling needs 5/8-inch Type X board.',
          'The door between the garage and the house must be solid wood or steel at least 1-3/8 inches thick, or a 20-minute fire-rated door. It has to close and latch on its own, and it may not open into a bedroom. Any ducts in the garage or passing into the house must be sheet metal with no openings into the garage.',
          'On energy, an unheated garage sits outside the insulated envelope of the house, so its outer walls do not need insulation. The wall and ceiling it shares with the house do: they must be insulated and air sealed. If you plan to heat the garage as a gym or workshop, it becomes conditioned space and the whole garage has to meet the energy code.',
        ],
      },
      {
        heading: 'EV charging and power',
        paragraphs: [
          'For new homes with an attached garage or carport, Washington requires at least one dedicated 40-amp, 208/240-volt circuit for charging an electric vehicle. Even when the rule does not apply, for example a detached garage on an existing house, running the conduit and circuit is simplest while the walls are still open.',
          'Lighting, outlets and a door opener all ride on the electrical permit. Electrical work on our projects is done by licensed electricians.',
        ],
      },
      {
        heading: 'Thinking about a garage conversion instead?',
        paragraphs: [
          'If what you really need is a rental unit, a home office or room for family, converting an existing garage can be faster than building new, because the foundation, walls and roof are already there. Our garage-to-ADU guide covers the permits, parking and code work on the Eastside, and our ADU construction page lists garage conversions from $95,000 for about 400-500 square feet.',
          'If you are replacing only the garage door, the 2025 Cost vs Value report for the Seattle market puts a garage door replacement at $5,290 on average. A new garage depends on size, foundation, roof style and finishes, so the number comes in a written quote after the site visit.',
        ],
      },
      {
        heading: 'How a garage project runs with TopVolk',
        paragraphs: [
          'TopVolk Construction is a licensed and insured Washington general contractor. You get a free on-site estimate that covers where the garage can go and which permit it needs, a written workmanship warranty in the contract, and $100 for every day the work runs past the agreed deadline. Permit fees from the city are passed through at cost.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Do I need a permit to build a garage in Seattle?',
        answer:
          'Yes. Seattle exempts only small one-story storage buildings of about 120 square feet. Most garages up to 750 square feet, one story, with beams of 14 feet or less and outside environmentally critical areas qualify for the faster subject-to-field-inspection permit.',
      },
      {
        question: 'What size shed or garage can I build in Bellevue without a permit?',
        answer:
          'Bellevue exempts accessory structures under 200 square feet from a building permit, but they still have to meet the land use rules for setbacks, height and lot coverage. A garage for a car is larger than that, so it needs a permit.',
      },
      {
        question: 'How close to the property line can a detached garage be in Bellevue?',
        answer:
          'On lots under 20,000 square feet: at least 10 feet from a street right-of-way, access easement or private road, the same front and side setbacks as the house, and 5 feet from the rear property line, generally up to 15 feet tall and up to 10 percent of the lot.',
      },
      {
        question: 'What fire protection does an attached garage need?',
        answer:
          'At least 1/2-inch gypsum board on the garage side of walls and ceilings shared with the house, 5/8-inch Type X board under living space above the garage, and a self-closing, self-latching door that is solid wood or steel at least 1-3/8 inches thick or 20-minute rated.',
      },
      {
        question: 'Does a new garage need an EV charging circuit?',
        answer:
          'For new homes with an attached garage or carport, Washington requires one dedicated 40-amp, 208/240-volt circuit for EV charging. For a detached garage on an existing home it is optional but cheapest to install during construction.',
      },
      {
        question: 'Do I need to insulate a garage?',
        answer:
          'Not the outer walls of an unheated garage. The wall and ceiling shared with the house must be insulated and air sealed. A heated garage counts as conditioned space and has to meet the full energy code.',
      },
      {
        question: 'How much does it cost to build a garage?',
        answer: `It depends on size, foundation, roof style, power and finishes, so TopVolk gives a written quote after a free on-site visit. For reference, the 2025 Cost vs Value report puts a Seattle-area garage door replacement at $5,290 on average. Call ${PHONE_DISPLAY}.`,
      },
      {
        question: 'Which areas do you serve?',
        answer:
          'Seattle, Bellevue, Kirkland, Redmond, Renton and communities across King, Snohomish and Pierce counties. The full list is on our service areas page.',
      },
    ],
  },

  'tile-installation': {
    metaTitle: 'Tile Installation in Seattle & Bellevue: Showers, Floors, Backsplashes',
    metaDescription:
      'Tile showers, bathroom floors and kitchen backsplashes in Seattle and Bellevue: what goes behind the tile, how a shower pan is built and tested, when a permit is needed and the asbestos check for old tile.',
    heroSubtitle: 'Shower tile, floor tile and backsplashes • Waterproofing done before tile • Licensed & Insured • Free on-site estimate',
    heading: 'Tile Work That Lasts: What Happens Behind the Tile',
    intro:
      'Most tile problems are not tile problems. Cracked grout, a loose floor tile or a stain on the ceiling below a shower usually trace back to what is under the surface: the backer board, the waterproofing, the slope of the shower pan. Here is what a durable tile job includes, and where Seattle and Bellevue rules come in.',
    sections: [
      {
        heading: 'Tile showers: the part you never see',
        paragraphs: [
          'Shower walls get tile over a board made for wet areas: cement board, fiber-cement or glass-mat gypsum. Regular drywall is not made for that job. The residential code also asks for a waterproof surface on shower walls to at least 6 feet above the floor.',
          'The floor of a tiled shower is built in layers. Under the tile sits a waterproof liner, the shower pan, that slopes gently to the drain and turns up the walls, the curb and any bench, so water that gets through the grout still ends up in the drain. Before any tile goes on, the pan is filled with a couple of inches of water and left for the inspector. That flood test is how a leak gets caught before it is hidden under tile, instead of showing up later as a stain on the ceiling below.',
          'Size matters too. Washington wants enough room inside a shower to turn around comfortably, and a pan the size of a standard 5-foot tub always qualifies. Our tub-to-shower guide explains the rule for tighter spaces.',
        ],
      },
      {
        heading: 'Choosing tile for a Pacific Northwest home',
        paragraphs: [
          'For wet floors and showers, porcelain is the safe default. To be certified as porcelain, a tile has to absorb 0.5 percent of water or less in testing, so it shrugs off splashes, mopping and the damp months. Ceramic wall tile is fine on walls and backsplashes where water does not stand.',
          'Large tiles look clean but need a flatter floor, so older houses with a slight sag may need the subfloor leveled first. Small mosaics follow the slope of a shower floor more easily, which is why they are common on shower pans. Matte or textured finishes give better footing on a bathroom floor than polished ones.',
          'Whoever installs your tile, ask which waterproofing membrane and which mortar they plan to use, and whether both are rated for the size and type of tile you picked. The tile industry publishes installation standards for exactly this, and a good answer names the products.',
        ],
      },
      {
        heading: 'Do you need a permit for tile?',
        paragraphs: [
          'New tile over existing walls and floors is usually finish work. Seattle lists surface finishes over existing walls among work that typically needs no permit, and minor alterations of $6,000 or less in a 6-month period can go without a building permit as long as they do not touch load-bearing framing or exterior walls. The Eastside cities on MyBuildingPermit.com likewise exempt interior finish work.',
          'The plumbing is different. Replacing a tub or shower needs a plumbing permit in Bellevue and the other Eastside cities, and in Seattle the plumbing permit and inspection come from Public Health – Seattle & King County. If your tile project includes a new shower valve, a moved drain or a tub-to-shower conversion, plan on that permit.',
        ],
      },
      {
        heading: 'Removing old tile: check for asbestos first',
        paragraphs: [
          'Older vinyl floor tile and mastic can contain asbestos. Washington law requires a good-faith asbestos inspection of materials a project will disturb, and the results go to the contractor before work starts. The Puget Sound Clean Air Agency lets the owner of an owner-occupied single-family house do the survey; for rentals and condos a certified inspector does it.',
          'Testing a few samples before demolition keeps the schedule predictable. If a material tests positive, it is handled under the agency rules before the new tile work starts.',
        ],
      },
      {
        heading: 'What tile work costs',
        paragraphs: [
          'Our bathroom remodel cost guide lists a full tile shower with a glass enclosure at $4,500-$8,000 and a custom walk-in shower with a bench at $8,000-$15,000. In kitchens, our kitchen cost guide puts backsplash tile work at $1,500-$3,500. These are market ranges for planning; your price comes in a written quote after a free on-site visit.',
          'What moves the number: the size of the area, removing old tile and mortar beds, subfloor repair, waterproofing, the tile itself and layout complexity such as niches, benches and patterns.',
        ],
      },
      {
        heading: 'How a tile project runs with TopVolk',
        paragraphs: [
          'TopVolk Construction is a licensed and insured Washington general contractor. You get a free on-site estimate, a written workmanship warranty in the contract, and $100 for every day the work runs past the agreed deadline. Plumbing on our projects is done by licensed plumbers, and permit fees are passed through at cost.',
        ],
      },
    ],
    faqs: [
      {
        question: 'What should be behind tile in a shower?',
        answer:
          'A board made for wet areas, such as cement board, fiber-cement or glass-mat gypsum, plus a waterproofing layer. Regular drywall should not be used behind shower tile.',
      },
      {
        question: 'How is a tile shower pan tested?',
        answer:
          'Before tile is installed, the sloped liner is filled with about 2 inches of water so leaks show up at inspection, before anything is covered.',
      },
      {
        question: 'Do I need a permit to retile a bathroom in Seattle or Bellevue?',
        answer:
          'New tile over existing walls and floors is usually finish work without a building permit. Replacing a tub, a shower or a shower valve needs a plumbing permit in both cities.',
      },
      {
        question: 'Is porcelain or ceramic better for a bathroom floor?',
        answer:
          'Porcelain is the safer choice for wet floors because certified porcelain absorbs 0.5 percent of water or less. Ceramic works well on walls and backsplashes.',
      },
      {
        question: 'Can old floor tile contain asbestos?',
        answer:
          'Yes, older vinyl tile and mastic can. Washington requires an asbestos inspection of materials a remodel will disturb, shared with the contractor before work starts. Owner-occupants of single-family homes may do their own survey.',
      },
      {
        question: 'How much does a tile shower cost?',
        answer: `Our bathroom cost guide lists a full tile shower with a glass enclosure at $4,500-$8,000 and a custom walk-in shower with a bench at $8,000-$15,000. Call ${PHONE_DISPLAY} for a written quote after a free on-site visit.`,
      },
      {
        question: 'Do you install kitchen backsplashes?',
        answer:
          'Yes. Backsplash tile work typically runs $1,500-$3,500 according to our kitchen cost guide, depending on area and tile.',
      },
      {
        question: 'Which areas do you serve?',
        answer:
          'Seattle, Bellevue, Kirkland, Redmond, Renton and communities across King, Snohomish and Pierce counties. The full list is on our service areas page.',
      },
    ],
  },
  // Electrical and plumbing (2026-12-15, owner's request): TopVolk is a general contractor,
  // so these hubs describe coordination, not trade work. Licensed subcontractors do the
  // wiring, piping and their permits; TopVolk schedules them and does the surrounding
  // construction (walls, drywall, tile, paint, finish). Permit facts reuse what the site
  // already publishes (ADU electrical guide, tile hub).
  'electrical': {
    metaTitle: 'Electrical Coordination for Remodels in Seattle & Bellevue | TopVolk',
    metaDescription:
      'Electrical in your remodel without managing trades yourself: licensed electrical subcontractors do the wiring, panels and electrical permits, TopVolk schedules them and finishes the drywall and paint. Free on-site estimate.',
    heroSubtitle: 'Licensed electrical subcontractors, one general contractor running the project • Drywall, paint and finish after the electricians • Free on-site estimate',
    heading: 'How Electrical Work Runs on a TopVolk Remodel',
    intro:
      'TopVolk Construction is a licensed and insured Washington general contractor, and we do not sell electrical work as a separate trade. When a kitchen, bathroom, basement or ADU needs new circuits, a panel upgrade or new lighting, the electrical work and the electrical permit are handled by a licensed electrical contractor working as our subcontractor. We plan that work into the remodel, schedule the electrician around framing and inspections, and our crew closes up the walls afterwards, so you have one contact for the whole project.',
    sections: [
      {
        heading: 'Who does what',
        paragraphs: [
          'The licensed electrical subcontractor designs the circuits, does the wiring and panel work and pulls the electrical permit. In Seattle that permit comes from SDCI, and the person pulling it must hold a Washington State electrical contractor license, unless owners are doing the work themselves on a home they own and live in.',
          'TopVolk runs everything around it: the remodel plan and schedule, the walls and ceilings that have to be opened, the order of trades, and the drywall, patching, paint and trim once the electrician is done.',
        ],
      },
      {
        heading: 'Why the order of work matters',
        paragraphs: [
          'New wiring goes in while the walls are open, and it has to pass inspection before insulation and drywall cover it. When the electrician and the drywall crew are booked by different people, walls can sit open for days waiting on an inspection. We book the electrician, the inspection and our drywall crew in sequence so the room keeps moving.',
          'Electrical work leaves holes in walls and ceilings. On our projects closing them is part of the job: drywall patches, paint and finish, so the room is ready to use rather than cut open.',
        ],
      },
      {
        heading: 'Planning an ADU or a bigger remodel?',
        paragraphs: [
          'An ADU raises the biggest electrical question: a subpanel on the house service or a separate meter. Our ADU electrical guide walks through both options in Seattle, the SDCI permit and inspections and the City Light application, so you can decide before the site plan is drawn.',
        ],
      },
      {
        heading: 'How a project runs with TopVolk',
        paragraphs: [
          'You get a free on-site estimate for the whole remodel, a written workmanship warranty in the contract, and $100 for every day the work runs past the agreed deadline.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Does TopVolk do electrical work itself?',
        answer:
          'No. TopVolk is a general contractor. Wiring, panel work and electrical permits on our projects are done by licensed electrical contractors working as our subcontractors. We coordinate their schedule with the rest of the remodel and handle the drywall, paint and finish.',
      },
      {
        question: 'Who pulls the electrical permit?',
        answer:
          'The licensed electrical subcontractor. In Seattle, SDCI requires the person pulling an electrical permit to hold a Washington State electrical contractor license, unless owners are doing the work themselves on a home they own and live in.',
      },
      {
        question: 'Do I have to hire and manage the electrician myself?',
        answer:
          'No. The licensed electrician comes in as part of your remodel, and we schedule the work, the inspections and the wall repair around it, so you deal with one contractor.',
      },
      {
        question: 'Which areas do you serve?',
        answer:
          'Seattle, Bellevue, Kirkland, Redmond, Renton and communities across King, Snohomish and Pierce counties. The full list is on our service areas page.',
      },
    ],
  },
  'plumbing': {
    metaTitle: 'Plumbing Coordination for Remodels in Seattle & Bellevue | TopVolk',
    metaDescription:
      'Plumbing in your remodel without managing trades yourself: licensed plumbing subcontractors do the pipe, drain and fixture work and the permit, TopVolk schedules them and finishes the walls, tile and paint. Free on-site estimate.',
    heroSubtitle: 'Licensed plumbing subcontractors, one general contractor running the project • Walls, tile and paint after the plumbers • Free on-site estimate',
    heading: 'How Plumbing Work Runs on a TopVolk Remodel',
    intro:
      'TopVolk Construction is a licensed and insured Washington general contractor, and we do not sell plumbing as a separate trade. When a bathroom, kitchen, basement or ADU needs a moved drain, a new shower valve or new supply lines, the plumbing work and its permit are handled by licensed plumbing subcontractors. We plan that work into the remodel, schedule the plumber around demolition and inspections, and our crew finishes the walls, floors and tile around the new lines, so you have one contact for the whole project.',
    sections: [
      {
        heading: 'Who does what',
        paragraphs: [
          'The licensed plumbing subcontractor does the pipe, drain and fixture work and handles the plumbing permit. Replacing a tub or shower needs a plumbing permit in Bellevue and the other Eastside cities, and in Seattle the plumbing permit and inspection come from Public Health – Seattle & King County.',
          'TopVolk runs everything around it: demolition, opening and closing walls and floors, waterproofing and tile in wet areas, drywall and paint, and the order of trades.',
        ],
      },
      {
        heading: 'Why the order of work matters',
        paragraphs: [
          'Drain and supply lines go in while the floor and walls are open, and they have to pass inspection before they are covered. We book the plumber, the inspection and our tile and drywall crew in sequence, so a bathroom does not sit open waiting for the next trade.',
        ],
      },
      {
        heading: 'Planning a bathroom or an ADU?',
        paragraphs: [
          'Turning a tub into a walk-in shower is one of the most common jobs where plumbing and tile meet. Our tub-to-shower guide covers the drain, the valve, the waterproofing and the permit, and our bathroom and ADU pages show the full remodel around them.',
        ],
      },
      {
        heading: 'How a project runs with TopVolk',
        paragraphs: [
          'You get a free on-site estimate for the whole remodel, a written workmanship warranty in the contract, and $100 for every day the work runs past the agreed deadline.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Does TopVolk do plumbing work itself?',
        answer:
          'No. TopVolk is a general contractor. Pipe, drain and fixture work on our projects is done by licensed plumbing subcontractors. We coordinate their schedule with the rest of the remodel and handle the walls, tile, paint and finish.',
      },
      {
        question: 'Does a bathroom remodel need a plumbing permit?',
        answer:
          'Replacing a tub, a shower or a shower valve needs a plumbing permit in Bellevue and the other Eastside cities, and in Seattle the plumbing permit and inspection come from Public Health – Seattle & King County. On our projects the licensed plumbing subcontractor handles it.',
      },
      {
        question: 'Do I have to hire and manage the plumber myself?',
        answer:
          'No. The licensed plumber comes in as part of your remodel, and we schedule the work, the inspections and the finish work around it, so you deal with one contractor.',
      },
      {
        question: 'Which areas do you serve?',
        answer:
          'Seattle, Bellevue, Kirkland, Redmond, Renton and communities across King, Snohomish and Pierce counties. The full list is on our service areas page.',
      },
    ],
  },
  // HVAC (2026-12-15, owner's request, same as electrical and plumbing): coordination only.
  // Licensed HVAC subcontractors size and install the equipment, ducts and line sets and
  // handle the mechanical permit; TopVolk does the construction around them. No incentive
  // or tax credit figures (the federal 25C heat pump credit ended after 2025).
  'hvac': {
    metaTitle: 'HVAC Coordination for Remodels in Seattle & Bellevue | TopVolk',
    metaDescription:
      'Heating and cooling in your remodel without managing trades yourself: licensed HVAC subcontractors install the heat pump, mini-split or ductwork and handle the mechanical permit, TopVolk schedules them and does the framing, drywall and finish. Free on-site estimate.',
    heroSubtitle: 'Licensed HVAC subcontractors, one general contractor running the project • Framing, drywall and finish around the new system • Free on-site estimate',
    heading: 'How HVAC Work Runs on a TopVolk Remodel',
    intro:
      'TopVolk Construction is a licensed and insured Washington general contractor, and we do not sell HVAC work as a separate trade. When a basement, addition, ADU or larger remodel needs a heat pump, a ductless mini-split, a furnace replacement or new duct runs, the equipment, ductwork, refrigerant lines and the mechanical permit for that work are handled by licensed HVAC subcontractors. We plan that work into the remodel, schedule the HVAC crew around framing and inspections, and our crew builds and finishes around it, so you have one contact for the whole project.',
    sections: [
      {
        heading: 'Who does what',
        paragraphs: [
          'The licensed HVAC subcontractor sizes the system with a load calculation, installs the equipment, ducts and refrigerant line sets, commissions the system and handles the mechanical permit and its inspections.',
          'TopVolk runs everything around it: the remodel plan and schedule, the framing for duct chases and soffits, the walls and ceilings that have to be opened, the order of trades, and the drywall, insulation, paint and trim once the HVAC work is done.',
        ],
      },
      {
        heading: 'Why the order of work matters',
        paragraphs: [
          'New duct runs and line sets go in while the walls and ceilings are open, and they have to pass the rough-in inspection before insulation and drywall cover them. We book the HVAC subcontractor, the inspection and our drywall crew in sequence, so the room does not sit open waiting for the next trade.',
          'Where the new system goes is a construction decision as much as an HVAC one: a duct run needs a chase or a soffit, a mini-split head needs a wall penetration and a line-set path. Planning that before framing avoids cutting finished walls later.',
        ],
      },
      {
        heading: 'Finishing a basement or building an ADU?',
        paragraphs: [
          'A finished basement usually needs its own heating plan, either an extension of the existing ductwork or a ductless mini-split. Our basement finishing cost guide compares both options, and our ADU pages cover the full build around them.',
        ],
      },
      {
        heading: 'How a project runs with TopVolk',
        paragraphs: [
          'You get a free on-site estimate for the whole remodel, a written workmanship warranty in the contract, and $100 for every day the work runs past the agreed deadline.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Does TopVolk do HVAC work itself?',
        answer:
          'No. TopVolk is a general contractor. Heat pumps, mini-splits, furnaces and ductwork on our projects are installed by licensed HVAC subcontractors. We coordinate their schedule with the rest of the remodel and handle the framing, drywall, paint and finish.',
      },
      {
        question: 'Who handles the mechanical permit?',
        answer:
          'The licensed HVAC subcontractor. Installing or replacing a furnace, heat pump or ductless system usually needs a mechanical permit from the city or county, with a rough-in and a final inspection. We schedule those inspections with the rest of the project.',
      },
      {
        question: 'Do I have to hire and manage the HVAC contractor myself?',
        answer:
          'No. The licensed HVAC contractor comes in as part of your remodel, and we schedule the work, the inspections and the finish work around it, so you deal with one contractor.',
      },
      {
        question: 'Which areas do you serve?',
        answer:
          'Seattle, Bellevue, Kirkland, Redmond, Renton and communities across King, Snohomish and Pierce counties. The full list is on our service areas page.',
      },
    ],
  },
};

export function getHubContent(slug: string): HubContent | undefined {
  return hubContent[slug];
}
