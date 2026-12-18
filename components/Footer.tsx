'use client';

import Link from 'next/link';
import { PHONE_DISPLAY, PHONE_NUMBER, BUSINESS_EMAIL, BUSINESS_NAME, BUSINESS_ADDRESS, GOOGLE_RATING, GOOGLE_REVIEW_COUNT } from '@/lib/utils';
import { LICENSE, PROFILES } from '@/lib/data/business';
import { usePathname } from 'next/navigation';
import { featuredServices, visibleServices } from '@/lib/data/services';
import { seattleCounties, getAllCities } from '@/lib/data/seattle-counties';

// Footer services: the 6 featured hubs plus 6 more visible hubs that have
// allowlisted city pages but no sitewide link. On 2026-11-16 URL Inspection
// showed 11 of 30 service hubs never crawled by Google (painting, tile,
// garage-construction, window-installation, handyman among them) although all
// sit in sitemap-phase1: only /services linked to them. The footer renders on
// every page, so each hub listed here gets ~480 internal links. Hidden
// (insurance-gated) services stay out, as everywhere else.
const EXTRA_FOOTER_SERVICES = [
  'flooring-installation',
  'painting',
  'window-installation',
  'garage-construction',
  'tile-installation',
  'handyman-services',
];

export default function Footer() {
  const majorServices = [
    ...featuredServices,
    ...visibleServices.filter((s) => EXTRA_FOOTER_SERVICES.includes(s.slug)),
  ];
  
  // Seattle area counties we serve
  const serviceAreas = seattleCounties.map(county => ({
    name: county.name,
    slug: county.slug,
    cityCount: county.totalCities
  }));

  // Service-area map follows the page's city (e.g. /services/.../auburn -> Auburn)
  // instead of a fixed Seattle pin; falls back to a regional Puget Sound view.
  const pathname = usePathname();
  const cityForMap = getAllCities().find(
    (c) => (pathname || '').split('/').filter(Boolean).includes(c.slug)
  );
  const mapQuery = cityForMap ? `${cityForMap.name}, WA` : 'Puget Sound, WA';
  const mapZoom = cityForMap ? 11 : 8;
  const mapTitle = cityForMap
    ? `TopVolk Construction service area near ${cityForMap.name}, WA`
    : 'TopVolk Construction service area across Western, Central & Eastern Washington';

  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <h3 className="text-white text-xl font-bold mb-4">{BUSINESS_NAME}</h3>
            <p className="text-sm mb-2">Serving Seattle Area</p>
            <address className="text-sm mb-2 not-italic">{BUSINESS_ADDRESS}</address>
            <p className="mb-2">
              <a 
                href={`tel:${PHONE_NUMBER}`} 
                onClick={() => {
                  // GTM Event - Phone Click
                  if (typeof window !== 'undefined' && (window as any).dataLayer) {
                    (window as any).dataLayer.push({
                      event: 'phone_click',
                    });
                  }
                }}
                className="hover:text-white transition"
              >
                {PHONE_DISPLAY}
              </a>
            </p>
            <p className="mb-2">
              <a href={`mailto:${BUSINESS_EMAIL}`} className="hover:text-white transition text-sm">
                {BUSINESS_EMAIL}
              </a>
            </p>
            <p className="text-sm mt-4">Free Estimates</p>
            <p className="text-sm">Licensed & Insured</p>
            <p className="text-sm">
              WA License{' '}
              <a href={LICENSE.verifyUrl} target="_blank" rel="noopener noreferrer" className="hover:text-white transition underline">
                {LICENSE.number}
              </a>
            </p>
            <p className="text-sm">{GOOGLE_RATING}★ Rating ({GOOGLE_REVIEW_COUNT} reviews)</p>
            <ul className="flex flex-wrap gap-x-4 mt-3">
              {PROFILES.map((profile) => (
                <li key={profile.name}>
                  <a
                    href={profile.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block py-2 text-sm hover:text-white transition underline"
                  >
                    {profile.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-semibold mb-4">Our Services</h4>
            <ul className="space-y-2">
              {majorServices.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="hover:text-white transition text-sm"
                  >
                    {service.name}
                  </Link>
                </li>
              ))}
              <li className="pt-2">
                <Link
                  href="/blog"
                  className="hover:text-white transition text-sm font-semibold"
                >
                  Remodeling Cost & Permit Guides →
                </Link>
              </li>
            </ul>
          </div>

          {/* Service Areas */}
          <div>
            <h4 className="text-white font-semibold mb-4">Service Areas</h4>
            <ul className="space-y-2">
              {serviceAreas.map((area) => (
                <li key={area.slug}>
                  <Link
                    href={`/service-areas`}
                    className="hover:text-white transition text-sm"
                  >
                    {area.name}
                    <span className="text-gray-500 ml-1">({area.cityCount})</span>
                  </Link>
                </li>
              ))}
              <li className="pt-2">
                <Link
                  href="/service-areas"
                  className="hover:text-white transition text-sm font-semibold"
                >
                  View All Cities →
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact & Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">Get Free Quote</h4>
            <p className="text-sm mb-4">Quick response time</p>
            <a
              href={`tel:${PHONE_NUMBER}`}
              onClick={() => {
                // GTM Event - Phone Click
                if (typeof window !== 'undefined' && (window as any).dataLayer) {
                  (window as any).dataLayer.push({
                    event: 'phone_click',
                  });
                }
              }}
              className="text-white px-6 py-3 rounded-lg transition font-semibold inline-block mb-6 text-center"
              style={{ backgroundColor: '#F4B942' }}
            >
              {PHONE_DISPLAY}
            </a>
            
            <h4 className="text-white font-semibold mb-3 mt-6">Legal</h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link href="/privacy-policy" className="hover:text-white transition">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms-of-use" className="hover:text-white transition">
                  Terms of Use
                </Link>
              </li>
              <li>
                <Link href="/ca-notice-at-collection" className="hover:text-white transition">
                  CA Notice at Collection
                </Link>
              </li>
              <li>
                <Link href="/do-not-sell" className="hover:text-white transition">
                  Do Not Sell My Info
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Service Area Map */}
        <div className="border-t border-gray-800 mt-8 pt-8">
          <h4 className="text-white font-semibold mb-3 text-center">Service Area</h4>
          <div className="rounded-lg overflow-hidden max-w-4xl mx-auto">
            <iframe
              src={`https://maps.google.com/maps?q=${encodeURIComponent(mapQuery)}&t=&z=${mapZoom}&ie=UTF8&iwloc=&output=embed`}
              width="100%"
              height="240"
              style={{ border: 0 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title={mapTitle}
            />
          </div>
        </div>

        {/* Disclaimer */}
        <div className="border-t border-gray-800 mt-8 pt-8">
          <div className="max-w-4xl mx-auto text-xs text-gray-400 text-center space-y-2">
            <p>
              <strong className="text-gray-300">{BUSINESS_NAME}</strong> - Professional construction contractor specializing in residential remodeling and custom builds. Licensed and insured contractor serving Seattle, Bellevue, Tacoma, and surrounding King County areas.
            </p>
            <p>
              All project estimates are provided free of charge. We take full responsibility for every project and maintain direct communication with our clients throughout the construction process.
            </p>
          </div>
        </div>

        {/* ContractorsRanked badge: markup kept exactly as their code (Vlad,
            2026-12-18). The free profile unpublishes if the badge is removed. */}
        <div className="mt-8 flex justify-center">
          <a href="https://www.contractorsranked.com/bathroom-remodelers/mercer-island-wa" target="_blank" rel="noopener">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="https://www.contractorsranked.com/badges/contractors-ranked-listed.svg" alt="Listed on ContractorsRanked" width="240" height="80" loading="lazy" style={{ border: 0, maxWidth: '100%', height: 'auto' }} />
          </a>
        </div>

        {/* Copyright */}
        <div className="mt-6 pt-6 text-sm text-center text-gray-500">
          <p>&copy; {new Date().getFullYear()} {BUSINESS_NAME}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}




