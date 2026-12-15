import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { Clock, Wrench, Users, CheckCircle, MapPin } from 'lucide-react';
import Hero from '@/components/Hero';
import PromoSection from '@/components/PromoSection';
import Reviews from '@/components/Reviews';
import SEOPageContent from '@/components/SEOPageContent';
import { ServiceSchema, BreadcrumbSchema, LocalBusinessSchema, FAQSchema } from '@/components/StructuredData';
import { services, visibleServices } from '@/lib/data/services';
import { getAllCities } from '@/lib/data/seattle-counties';
import { sortByDistance } from '@/lib/data/cityCoords';
import { loadCityServiceContent } from '@/lib/content/loadPageContent';
import { isServiceCityIndexable } from '@/lib/data/indexAllowlist';
import { BUSINESS_NAME, PHONE_DISPLAY, PHONE_NUMBER } from '@/lib/utils';
import { serviceCityHref } from '@/lib/data/serviceCityLinks';
import OpenEstimateButton from '@/components/OpenEstimateButton';
import { LICENSE } from '@/lib/data/business';

const SITE_URL = 'https://www.topvolk.org';

// Trades TopVolk coordinates but does not perform (2026-12-15, owner's request): the
// city page says up front who does the work and pulls the permit, and what TopVolk does.
const COORDINATED_TRADES: Record<string, { trade: string; finish: string }> = {
  electrical: { trade: 'electrical', finish: 'drywall patching, paint and finish after the electricians' },
  plumbing: { trade: 'plumbing', finish: 'walls, floors, tile and paint around the new lines' },
  hvac: { trade: 'HVAC', finish: 'framing, drywall, paint and finish around the new ducts and equipment' },
};

interface PageProps {
  params: Promise<{
    service: string;
    city: string;
  }>;
}

/**
 * A /services/{service}/{city} combination exists as a page only when it has
 * something of its own to say: either it is on the index allowlist (it earns
 * impressions, clicks or organic visits) or the content pipeline wrote a text
 * for it. The remaining ~1,700 combinations were the same template with a
 * different city name; they rendered `noindex, follow` and still took most of
 * Googlebot's visits (URL Inspection sample 2026-11-06: 7 of 20 noindex template
 * pages recrawled 29-31.10, 3 of 19 allowlisted pages recrawled after 22.10, the
 * six rewritten pages not since 16.07-30.09). Those combinations now return 404
 * so the crawl budget goes to pages we want indexed.
 *
 * 2026-11-16: the ~1,500 combinations that had a pipeline text but sat outside
 * the allowlist (`noindex, follow`) return 404 as well. Ten days after the first
 * removal URL Inspection showed no shift: 0 of 20 sampled noindex pages and 0 of
 * 19 sampled allowlisted pages recrawled, while 4 allowlisted pages dropped to
 * "Crawled - currently not indexed" without a new crawl. A noindex page cannot
 * rank, so nothing is lost; the YAML stays in content/cities for future merges
 * into city pages. The allowlist is the single gate for this route now.
 */
export function serviceCityPageExists(serviceSlug: string, citySlug: string): boolean {
  return isServiceCityIndexable(serviceSlug, citySlug);
}

export async function generateStaticParams() {
  const allCities = getAllCities();
  const params: { service: string; city: string }[] = [];

  services.forEach((service) => {
    allCities.forEach((city) => {
      if (!serviceCityPageExists(service.slug, city.slug)) return;
      params.push({
        service: service.slug,
        city: city.slug,
      });
    });
  });

  return params;
}

// Enable dynamic rendering for on-demand pages
export const dynamicParams = true;

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { service: serviceSlug, city: citySlug } = await params;
  const service = services.find(s => s.slug === serviceSlug);
  const allCities = getAllCities();
  const city = allCities.find(c => c.slug === citySlug);

  if (!service || !city) return {};
  if (!serviceCityPageExists(service.slug, city.slug)) notFound();

  // Every service renders in every city (30 × 118 = 3 540 pages), but over 90
  // days only a quarter of them earned a single impression and most of the
  // rest are the same template with a different city name. Only pages that
  // earn attention stay indexable: the list is generated from Search Console
  // and GA4 by Clients/TopVolk/SEO/build-index-allowlist.py. The earlier
  // blanket noindex hid pages that were ranking (`bathroom remodel fife`, 7.7
  // → 79); this one keeps any page with 10+ impressions, a click or an
  // organic visit, and a page that starts earning returns on the next run.
  const indexable = isServiceCityIndexable(service.slug, city.slug);

  const year = new Date().getFullYear();

  // AEO: lead the meta description with the unique direct-answer when available.
  const metaContent = loadCityServiceContent(citySlug, serviceSlug);
  const fallbackDescription = `Expert ${service.name.toLowerCase()} in ${city.name}, WA. Free estimates, licensed and insured contractor. Call ${PHONE_DISPLAY}.`;
  const description =
    typeof metaContent?.answer === 'string' && metaContent.answer.trim()
      ? metaContent.answer.trim()
      : fallbackDescription;

  return {
    title: `${service.name} in ${city.name}, WA (${year})`,
    description,
    keywords: `${service.name.toLowerCase()}, ${city.name}, Seattle area, home renovation, construction contractor`,
    // Indexable pages inherit the layout's robots (with its googleBot preview
    // directives); the rest say noindex to every crawler, googleBot included.
    ...(indexable
      ? {}
      : { robots: { index: false, follow: true, googleBot: { index: false, follow: true } } }),
    alternates: {
      canonical: `${SITE_URL}/services/${service.slug}/${city.slug}`,
    },
    openGraph: {
      title: `${service.name} in ${city.name}, WA | ${BUSINESS_NAME}`,
      description: `Expert ${service.name.toLowerCase()} in ${city.name}, WA. Licensed and insured, free estimates.`,
      url: `${SITE_URL}/services/${service.slug}/${city.slug}`,
    },
  };
}

export default async function ServiceCityPage({ params }: PageProps) {
  const { service: serviceSlug, city: citySlug } = await params;
  const service = services.find(s => s.slug === serviceSlug);
  const allCities = getAllCities();
  const city = allCities.find(c => c.slug === citySlug);
  
  if (!service || !city) {
    notFound();
  }
  // Template-only combination outside the index allowlist: see serviceCityPageExists.
  if (!serviceCityPageExists(service.slug, city.slug)) {
    notFound();
  }

  // Cities we also serve, nearest first — an alphabetical slice used to put
  // Aberdeen and Anacortes on a Bellevue page.
  const otherCities = sortByDistance(
    city.slug,
    allCities.filter(c => c.slug !== city.slug),
  ).slice(0, 8);

  // Get other services (limit to 5) — exclude hidden so insurance-removed
  // services don't get suggested from any visible page.
  const otherServices = visibleServices.filter(s => s.slug !== service.slug).slice(0, 5);

  // Load unique SEO content (YAML) generated by the SEO content pipeline.
  // Returns null when no content file exists — page falls back to static template.
  const uniqueContent = loadCityServiceContent(city.slug, service.slug);
  const faqItemsForSchema =
    uniqueContent?.faq?.map((f) => ({ question: f.q, answer: f.a })) ?? [];
  const coordinated = COORDINATED_TRADES[service.slug];

  return (
    <>
      {/* Structured Data */}
      <ServiceSchema
        name={service.name}
        description={service.description}
        url={`${SITE_URL}/services/${service.slug}/${city.slug}`}
        city={city.name}
      />
      <BreadcrumbSchema
        items={[
          { name: 'Home', url: SITE_URL },
          { name: 'Services', url: `${SITE_URL}/services` },
          { name: service.name, url: `${SITE_URL}/services/${service.slug}` },
          { name: city.name, url: `${SITE_URL}/services/${service.slug}/${city.slug}` },
        ]}
      />
      <LocalBusinessSchema city={city.name} service={service.name} />
      {faqItemsForSchema.length > 0 && <FAQSchema items={faqItemsForSchema} />}

      <Hero
        title={`${service.name} in ${city.name}`}
        subtitle={`Professional ${service.name.toLowerCase()} services in ${city.name} and surrounding areas • Licensed & Insured • Free estimates`}
        applianceImage={service.image}
      />

      {/* Services Section */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4 md:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-8">
            {service.name} Services in {city.name}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {service.services.map((item, index) => (
              <div key={index} className="bg-gray-50 p-6 rounded-lg border border-gray-200 flex items-start gap-3">
                <div className="text-gold-500 text-xl font-bold flex-shrink-0 mt-0.5">✓</div>
                <h3 className="font-semibold text-gray-900 text-lg">{item}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Coordinated trade: who does the work and pulls the permit, what TopVolk does */}
      {coordinated && (
        <section className="py-10 bg-white border-t border-gray-100">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto">
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
                How {coordinated.trade} work runs on a TopVolk remodel in {city.name}
              </h2>
              <p className="text-base md:text-lg leading-relaxed text-gray-700">
                {BUSINESS_NAME} is a licensed Washington general contractor (WA Lic.{' '}
                <a href={LICENSE.verifyUrl} target="_blank" rel="noopener noreferrer" className="text-gold-500 font-semibold hover:underline">
                  {LICENSE.number}
                </a>
                ). The {coordinated.trade} work and its permit are handled by licensed {coordinated.trade}{' '}
                subcontractors. We schedule them into your remodel, coordinate the inspections and do the{' '}
                {coordinated.finish}, so you have one contact for the whole project.
              </p>
            </div>
          </div>
        </section>
      )}

      {/* Why Choose Us */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Why Choose {BUSINESS_NAME} in {city.name}?
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
            <div className="bg-white p-6 rounded-lg shadow-md text-center">
              <div className="flex justify-center mb-4">
                <div 
                  className="w-16 h-16 rounded-full flex items-center justify-center"
                  style={{ backgroundColor: 'rgba(244, 185, 66, 0.15)' }}
                >
                  <CheckCircle className="w-10 h-10" style={{ color: '#F4B942' }} />
                </div>
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-900">Licensed & Insured</h3>
              <p className="text-gray-600">
                Fully licensed contractor with comprehensive insurance coverage for your peace of mind.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md text-center">
              <div className="flex justify-center mb-4">
                <div 
                  className="w-16 h-16 rounded-full flex items-center justify-center"
                  style={{ backgroundColor: 'rgba(244, 185, 66, 0.15)' }}
                >
                  <Clock className="w-10 h-10" style={{ color: '#F4B942' }} />
                </div>
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-900">Local Service</h3>
              <p className="text-gray-600">
                Serving {city.name} and surrounding areas with fast response times and local expertise.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md text-center">
              <div className="flex justify-center mb-4">
                <div 
                  className="w-16 h-16 rounded-full flex items-center justify-center"
                  style={{ backgroundColor: 'rgba(244, 185, 66, 0.15)' }}
                >
                  <Users className="w-10 h-10" style={{ color: '#F4B942' }} />
                </div>
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-900">Direct Communication</h3>
              <p className="text-gray-600">
                Work directly with Vladislav - no middlemen, clear expectations, honest recommendations.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md text-center">
              <div className="flex justify-center mb-4">
                <div 
                  className="w-16 h-16 rounded-full flex items-center justify-center"
                  style={{ backgroundColor: 'rgba(244, 185, 66, 0.15)' }}
                >
                  <Wrench className="w-10 h-10" style={{ color: '#F4B942' }} />
                </div>
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-900">Quality Guaranteed</h3>
              <p className="text-gray-600">
                Written workmanship warranty, and we pay $100 for every day past the agreed deadline.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Weekly Promo */}
      <PromoSection />

      {/* Reviews */}
      <Reviews title={`What Our ${city.name} Customers Say`} />

      {/* Unique SEO content (generated by pipeline) — below the reviews (Docs/SEO rule:
          hero, short selling blocks, reviews, long-form text, FAQ, closing CTA).
          Falls back to the static template below. */}
      {uniqueContent && (
        <SEOPageContent
          content={uniqueContent}
          cityName={city.name}
          serviceName={service.name}
        />
      )}

      {/* SEO Content — static fallback only when no unique YAML content exists */}
      {!uniqueContent && (
        <section className="py-12 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto">
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
                Professional {service.name} in {city.name}, WA
              </h2>

              <div className="text-gray-700 space-y-4">
                <p className="text-base md:text-lg leading-relaxed">
                  Looking for reliable <strong>{service.name.toLowerCase()}</strong> services in {city.name}?
                  {BUSINESS_NAME} provides professional construction and remodeling services throughout
                  {city.name} and the greater Seattle area.
                </p>

                <p className="text-base md:text-lg leading-relaxed">
                  {service.description} Vladislav Volkov
                  delivers quality craftsmanship with direct communication and transparent pricing.
                </p>

                <p className="text-base md:text-lg leading-relaxed">
                  We serve homeowners throughout {city.name} with free estimates, detailed project plans,
                  and quality inspection before completion. Licensed, insured, and committed to your satisfaction.
                  We pay $100 for every day past the agreed deadline.
                </p>
              </div>

              <div className="mt-8 flex flex-col sm:flex-row gap-4">
                <a
                  href={`tel:${PHONE_NUMBER}`}
                  className="inline-block text-center px-8 py-4 rounded-lg font-semibold text-lg transition shadow-md hover:shadow-lg"
                  style={{ backgroundColor: '#F4B942', color: '#ffffff' }}
                >
                  Call {PHONE_DISPLAY}
                </a>
                <OpenEstimateButton
                  className="inline-block text-center bg-gray-800 hover:bg-gray-900 text-white px-8 py-4 rounded-lg font-semibold text-lg transition shadow-md hover:shadow-lg"
                >
                  Request Free Quote
                </OpenEstimateButton>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Other Cities */}
      <section className="py-12 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-bold text-center mb-8">
            We Also Serve Nearby Cities
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
            {otherCities.map((otherCity) => (
              <Link
                key={otherCity.slug}
                href={serviceCityHref(service.slug, otherCity.slug, 'city')}
                className="bg-white p-4 rounded-lg hover:shadow-md transition text-center border border-gray-200"
              >
                <MapPin className="w-5 h-5 mx-auto mb-2 text-gold-500" />
                <span className="font-medium text-gray-900">{otherCity.name}</span>
              </Link>
            ))}
          </div>
          <div className="text-center mt-6">
            <Link
              href="/#service-areas"
              className="text-gold-500 hover:text-gold-600 font-semibold"
            >
              View All Cities →
            </Link>
          </div>
        </div>
      </section>

      {/* Other Services */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-bold text-center mb-8">
            Other Services in {city.name}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {otherServices.map((otherService) => (
              <Link
                key={otherService.slug}
                href={serviceCityHref(otherService.slug, city.slug, 'service')}
                className="bg-white rounded-lg shadow-md hover:shadow-xl transition overflow-hidden group border border-gray-200"
              >
                {otherService.image && (
                  <div className="w-full h-40 overflow-hidden">
                    <img 
                      src={otherService.image} 
                      alt={otherService.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                )}
                <div className="p-4">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    {otherService.title}
                  </h3>
                  <span className="text-gold-500 font-semibold hover:underline">
                    Learn more →
                  </span>
                </div>
              </Link>
            ))}
          </div>
          <div className="text-center mt-6">
            <Link
              href="/services"
              className="text-gold-500 hover:text-gold-600 font-semibold"
            >
              View All Services →
            </Link>
          </div>
        </div>
      </section>

    </>
  );
}
