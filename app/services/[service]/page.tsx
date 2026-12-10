import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { Clock, Wrench, Users, CheckCircle } from 'lucide-react';
import Hero from '@/components/Hero';
import PromoSection from '@/components/PromoSection';
import Reviews from '@/components/Reviews';
import WorksGallery from '@/components/WorksGallery';
import { ServiceSchema, BreadcrumbSchema, LocalBusinessSchema, FAQSchema } from '@/components/StructuredData';
import { services, visibleServices } from '@/lib/data/services';
import { buildServiceFaqs } from '@/lib/data/serviceFaqs';
import { serviceGalleries } from '@/lib/data/gallery';
import { seattleCounties } from '@/lib/data/seattle-counties';
import { BUSINESS_NAME, PHONE_DISPLAY, PHONE_NUMBER } from '@/lib/utils';
import { serviceCityHref } from '@/lib/data/serviceCityLinks';
import { guidesForService } from '@/lib/data/localGuides';
import { getHubContent } from '@/lib/data/hubContent';

const SITE_URL = 'https://www.topvolk.org';

interface PageProps {
  params: Promise<{
    service: string;
  }>;
}

export async function generateStaticParams() {
  return services.map((service) => ({
    service: service.slug,
  }));
}

// Enable dynamic rendering for on-demand pages
export const dynamicParams = true;

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { service: serviceSlug } = await params;
  const service = services.find(s => s.slug === serviceSlug);
  if (!service) return {};
  const hub = getHubContent(service.slug);

  return {
    title: hub?.metaTitle ?? `${service.name} in Seattle Area`,
    description: hub?.metaDescription ?? `Professional ${service.name.toLowerCase()} in Seattle, Bellevue, Tacoma. Licensed and insured contractor. Call ${PHONE_DISPLAY} for a free estimate.`,
    keywords: `${service.name.toLowerCase()}, Seattle, ${service.slug}, home renovation, construction contractor`,
    alternates: {
      canonical: `${SITE_URL}/services/${service.slug}`,
    },
    openGraph: {
      title: `${service.name} in Seattle Area | ${BUSINESS_NAME}`,
      description: `Professional ${service.name.toLowerCase()} in Seattle, Bellevue, Tacoma. Licensed and insured, free estimates.`,
      url: `${SITE_URL}/services/${service.slug}`,
    },
  };
}

export default async function ServicePage({ params }: PageProps) {
  const { service: serviceSlug } = await params;
  const service = services.find(s => s.slug === serviceSlug);
  
  if (!service) {
    notFound();
  }
  
  // Single source for the visible FAQ block and the FAQPage JSON-LD below.
  // Hubs with their own source-checked copy (lib/data/hubContent.ts) use their own FAQ.
  const hub = getHubContent(service.slug);
  const faqItems = hub ? hub.faqs : buildServiceFaqs(service);
  // Cost & permit guides for this service (lib/data/localGuides.ts); empty for most trades.
  const guides = guidesForService(service.slug);

  return (
    <>
      {/* Structured Data */}
      <ServiceSchema
        name={service.name}
        description={service.description}
        url={`${SITE_URL}/services/${service.slug}`}
      />
      <BreadcrumbSchema
        items={[
          { name: 'Home', url: SITE_URL },
          { name: 'Services', url: `${SITE_URL}/services` },
          { name: service.name, url: `${SITE_URL}/services/${service.slug}` },
        ]}
      />
      <LocalBusinessSchema service={service.name} />
      <FAQSchema items={faqItems} />

      <Hero
        title={`${service.name} in Seattle Area`}
        subtitle={hub?.heroSubtitle ?? `Professional ${service.name.toLowerCase()} services • Licensed & Insured • Free estimates`}
        applianceImage={service.image}
      />
      
      {/* Services Section */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4 md:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-8">
            {service.name} Services We Provide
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

      {/* Why Choose Us */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Why Choose {BUSINESS_NAME}?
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
              <h3 className="text-xl font-bold mb-3 text-gray-900">Quick Response</h3>
              <p className="text-gray-600">
                Fast project estimates and clear communication throughout the entire construction process.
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

      {/* Our Works */}
      <section id="works" className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Recent Remodel Works
            </h2>
          </div>
          <WorksGallery works={serviceGalleries[serviceSlug]?.works} previews={serviceGalleries[serviceSlug]?.previews} />
        </div>
      </section>

      <Reviews />

      {/* SEO Content: own copy for hubs listed in lib/data/hubContent.ts, the shared text for the rest */}
      {hub ? (
        <section className="py-12 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto">
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">{hub.heading}</h2>
              <p className="text-base md:text-lg leading-relaxed text-gray-700 mb-8">{hub.intro}</p>
              {hub.sections.map((section) => (
                <div key={section.heading} className="mb-8">
                  <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-4">{section.heading}</h3>
                  <div className="text-gray-700 space-y-4">
                    {section.paragraphs.map((para, i) => (
                      <p key={i} className="text-base md:text-lg leading-relaxed">{para}</p>
                    ))}
                  </div>
                </div>
              ))}
              <p className="text-base md:text-lg leading-relaxed text-gray-700">
                Call{' '}
                <a href={`tel:${PHONE_NUMBER}`} className="text-gold-500 font-semibold hover:underline">
                  {PHONE_DISPLAY}
                </a>{' '}
                or use the form on this page to book a free on-site estimate.
              </p>
            </div>
          </div>
        </section>
      ) : (
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
              Professional {service.name} in Seattle, Bellevue, and Tacoma
            </h2>
            
            <div className="text-gray-700 space-y-4">
              <p className="text-base md:text-lg leading-relaxed">
                {service.description}
              </p>
              
              <p className="text-base md:text-lg leading-relaxed">
                <strong>{BUSINESS_NAME}</strong> delivers professional 
                {service.name.toLowerCase()} services across Seattle, Bellevue, Tacoma, and surrounding King County areas. 
                Vladislav Volkov, a licensed and insured contractor, provides direct communication, transparent pricing, 
                and takes full responsibility for every project.
              </p>

              <p className="text-base md:text-lg leading-relaxed">
                Whether you're updating a single room or planning a complete transformation, we offer free estimates, 
                detailed construction plans, and quality inspection before project completion. Contact us today at{' '}
                <a href={`tel:${PHONE_NUMBER}`} className="text-gold-500 font-semibold hover:underline">
                  {PHONE_DISPLAY}
                </a>{' '}
                to discuss your {service.name.toLowerCase()} project.
              </p>
            </div>
          </div>
        </div>
      </section>
      )}
      
      {/* Cost & permit guides for this service: crawl path from a hub that is
          recrawled every few days to posts and local pages that are not. */}
      {guides.length > 0 && (
        <section className="py-12 bg-gray-50 border-t border-gray-100">
          <div className="container mx-auto px-4">
            <div className="max-w-5xl mx-auto">
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-8 text-center">
                {service.name} Cost &amp; Permit Guides
              </h2>
              <div className={`grid gap-6 md:grid-cols-2 ${guides.length >= 4 ? 'lg:grid-cols-4' : 'lg:grid-cols-3'}`}>
                {guides.map((g) => (
                  <Link
                    key={g.href}
                    href={g.href}
                    className="block bg-white p-6 rounded-lg border border-gray-200 hover:shadow-md transition"
                  >
                    <h3 className="text-lg font-bold text-gray-900 mb-2">{g.title}</h3>
                    <p className="text-gray-700 text-sm leading-relaxed">{g.blurb}</p>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* FAQ Section */}
      <section className="py-12 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-8 text-center">
              Frequently Asked Questions
            </h2>
            <div className="space-y-6">
              {faqItems.map((faq, index) => (
                <div key={index} className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">{faq.question}</h3>
                  <p className="text-gray-700 leading-relaxed">{faq.answer}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Service Areas */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {service.name} Service Areas
            </h2>
            <p className="text-xl text-gray-600">
              We provide {service.name.toLowerCase()} services throughout the greater Seattle area
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {seattleCounties.map((county) => (
              <div
                key={county.slug}
                className="bg-white p-6 rounded-lg shadow-md"
              >
                <h3 className="text-2xl font-bold text-gray-900 mb-4 pb-3 border-b-2" style={{ borderColor: '#F4B942' }}>
                  {county.name}
                  <span className="text-base font-normal text-gray-600 ml-2">
                    ({county.totalCities} cities)
                  </span>
                </h3>
                <div className="grid grid-cols-2 gap-2">
                  {county.cities.map((cityName, idx) => {
                    const citySlug = cityName.toLowerCase().replace(/\s+/g, '-');
                    return (
                      <Link
                        key={idx}
                        href={serviceCityHref(service.slug, citySlug, 'city')}
                        className="text-gray-700 hover:text-gold-500 transition py-1 text-sm"
                      >
                        {cityName}
                      </Link>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Other Services */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Other Services We Offer
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {visibleServices
              .filter(s => s.slug !== serviceSlug)
              .map((otherService) => (
                <Link
                  key={otherService.slug}
                  href={`/services/${otherService.slug}`}
                  prefetch={false}
                  className="bg-white rounded-lg shadow-md hover:shadow-xl transition overflow-hidden group"
                >
                  {otherService.image && (
                    <div className="relative w-full h-48 overflow-hidden">
                      <Image
                        src={otherService.image}
                        alt={otherService.title}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                  )}
                  <div className="p-6">
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">
                      {otherService.title}
                    </h3>
                    <p className="text-gray-600 mb-4">{otherService.description}</p>
                    <span className="text-gold-500 font-semibold hover:underline">
                      Learn more →
                    </span>
                  </div>
                </Link>
              ))}
          </div>
        </div>
      </section>
    </>
  );
}
