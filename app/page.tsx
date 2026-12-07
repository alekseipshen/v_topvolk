import Hero from '@/components/Hero';
import PromoSection from '@/components/PromoSection';
import Reviews from '@/components/Reviews';
import WorksGallery from '@/components/WorksGallery';
import { HomepageSchemas } from '@/components/StructuredData';
import { featuredServices } from '@/lib/data/services';
import { homeWorks, homePreviews } from '@/lib/data/gallery';
import { seattleCounties } from '@/lib/data/seattle-counties';
import { homeFaqs } from '@/lib/data/faqs';
import { aduModels, formatPrice } from '@/lib/data/adu';
import { costGuides, localGuides } from '@/lib/data/localGuides';
import { CheckCircle, Clock, Users, Wrench, Building2, Ruler, BedDouble, Bath } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

export default function HomePage() {
  return (
    <>
      {/* Structured Data */}
      <HomepageSchemas />

      {/* Hero Section */}
      <Hero
        title="Professional Home Renovation in Seattle"
        subtitle="Quality kitchen remodels, bathroom renovations, and custom deck installations"
        applianceImage="/hero-bg.jpg"
      />

      {/* Why Choose Us */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Why Choose TopVolk Construction?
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
                Licensed Washington general contractor, insured and bonded, with a written workmanship warranty in every project agreement.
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
              <h3 className="text-xl font-bold mb-3 text-gray-900">Quick Response Time</h3>
              <p className="text-gray-600">
                Fast communication and project estimates. We respect your time and keep you informed every step.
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
                No middlemen - you communicate directly with Vladislav. Clear expectations and honest recommendations.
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
              <h3 className="text-xl font-bold mb-3 text-gray-900">Transparent Pricing</h3>
              <p className="text-gray-600">
                Detailed estimates with no hidden fees. Full responsibility: we pay $100 for every day past the agreed deadline.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Weekly Promo Section */}
      <PromoSection />

      {/* SEO Content Section */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
              Expert Home Renovation Services in Seattle
            </h2>

            <div className="text-gray-700 space-y-4">
              <p className="text-base md:text-lg leading-relaxed">
                Transform your home with <strong>TopVolk Construction LLC</strong> - a professional construction contractor
                specializing in residential remodeling. Vladislav Volkov works with homeowners across
                Seattle, Bellevue, Tacoma, and surrounding King County areas.
              </p>

              <p className="text-base md:text-lg leading-relaxed">
                From <strong>kitchen remodels</strong> and <strong>bathroom renovations</strong> to custom <strong>deck installations</strong>
                and complete home transformations, we deliver quality craftsmanship with direct communication and transparent pricing.
                Licensed, insured, and committed to your satisfaction. We pay $100 for every day past the agreed deadline.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Services */}
      <section id="our-services" className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Services
            </h2>
            <p className="text-xl text-gray-600">
              Complete home renovation solutions for Seattle area homeowners
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredServices.map((service) => (
              <Link
                key={service.slug}
                href={`/services/${service.slug}`}
                prefetch={false}
                className="bg-white rounded-lg shadow-md hover:shadow-xl transition overflow-hidden group"
              >
                {service.image && (
                  <div className="relative w-full h-48 overflow-hidden">
                    <Image
                      src={service.image}
                      alt={service.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                )}
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 mb-4">{service.description}</p>
                  <span className="text-gold-500 font-semibold hover:underline">
                    Learn more →
                  </span>
                </div>
              </Link>
            ))}
          </div>

          <div className="text-center mt-8">
            <Link
              href="/services"
              className="inline-block px-8 py-3 rounded-lg font-semibold text-lg transition shadow-md hover:shadow-lg"
              style={{ backgroundColor: '#F4B942', color: '#ffffff' }}
            >
              View All Services
            </Link>
          </div>
        </div>
      </section>

      {/* ADU / Backyard Cottages */}
      <section id="adu" className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              ADU &amp; Backyard Cottages in Seattle
            </h2>
            <p className="text-xl text-gray-600">
              A backyard cottage that earns $2,000–$3,200/mo in rent, or a home for family — design, permits and construction from one team
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {aduModels
              .filter((m) => m.slug !== 'garage-conversion')
              .map((model) => (
                <Link
                  key={model.slug}
                  href={`/services/adu-construction#model-${model.slug}`}
                  prefetch={false}
                  className={`bg-white rounded-lg shadow-md hover:shadow-xl transition overflow-hidden group border ${
                    model.popular ? 'border-gold-500' : 'border-gray-200'
                  }`}
                >
                  <div className="relative w-full h-48 overflow-hidden">
                    <Image
                      src={model.image}
                      alt={model.imageAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    {model.popular && (
                      <span
                        className="absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-semibold text-white shadow"
                        style={{ backgroundColor: '#F4B942' }}
                      >
                        Most Popular
                      </span>
                    )}
                  </div>
                  <div className="p-6">
                    <div className="flex items-start justify-between gap-3 mb-3">
                      <h3 className="text-xl font-semibold text-gray-900">{model.name}</h3>
                      <span className="text-sm font-bold whitespace-nowrap" style={{ color: '#334e64' }}>
                        from {formatPrice(model.startingPrice)}
                      </span>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-gray-600 mb-4">
                      <span className="inline-flex items-center gap-1"><Ruler className="w-4 h-4 text-gold-500" />{model.sqft} sq ft</span>
                      <span className="inline-flex items-center gap-1"><BedDouble className="w-4 h-4 text-gold-500" />{model.bedrooms}</span>
                      <span className="inline-flex items-center gap-1"><Bath className="w-4 h-4 text-gold-500" />{model.bathrooms}</span>
                    </div>
                    <p className="text-gray-600 mb-2">{model.idealFor}</p>
                    <p className="text-sm font-semibold text-gold-600 mb-4">
                      Rents ≈ {formatPrice(model.rentMin)}–{formatPrice(model.rentMax)}/mo
                    </p>
                    <span className="text-gold-500 font-semibold hover:underline">View details →</span>
                  </div>
                </Link>
              ))}
          </div>

          <div className="text-center mt-8">
            <Link
              href="/services/adu-construction"
              className="inline-block px-8 py-3 rounded-lg font-semibold text-lg transition shadow-md hover:shadow-lg text-white"
              style={{ backgroundColor: '#334e64' }}
            >
              Explore ADU Options
            </Link>
          </div>
        </div>
      </section>

      {/* Service Areas */}
      <section id="service-areas" className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Service Areas Across Washington
            </h2>
            <p className="text-xl text-gray-600">
              Serving {seattleCounties.length} counties with {seattleCounties.reduce((sum, c) => sum + (c.totalCities || 0), 0)} cities across Western, Central &amp; Eastern Washington
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {seattleCounties.map((county) => (
              <div
                key={county.slug}
                className="bg-gray-50 p-6 rounded-lg border border-gray-200"
              >
                <h3 className="font-bold text-2xl text-gray-900 mb-4 pb-3 border-b border-gray-300">
                  {county.name}
                  <span className="text-sm font-normal text-gray-500 ml-2">({county.totalCities} cities)</span>
                </h3>
                <div className="flex flex-wrap gap-2">
                  {county.cities.map((city, index) => (
                    <Link
                      key={index}
                      href={`/cities/${city.toLowerCase().replace(/\s+/g, '-')}`}
                      className="text-sm bg-white px-3 py-1.5 rounded border border-gray-300 hover:border-gold-500 hover:bg-gold-50 transition"
                    >
                      {city}
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <p className="text-gray-600 text-lg mb-4">
              Can't find your city? We serve all of King, Snohomish, and Pierce Counties
            </p>
            <Link
              href={`tel:${require('@/lib/utils').PHONE_NUMBER}`}
              className="inline-block px-8 py-3 rounded-lg font-semibold transition shadow-md hover:shadow-lg"
              style={{ backgroundColor: '#F4B942', color: '#ffffff' }}
            >
              Call for a Free Estimate
            </Link>
          </div>
        </div>
      </section>

      {/* Our Recent Home Renovation Works */}
      <section id="works" className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Recent Home Renovation Works
            </h2>
            <p className="text-xl text-gray-600">
              Click any photo to view full size
            </p>
          </div>

          <WorksGallery works={homeWorks} previews={homePreviews} />
        </div>
      </section>

      {/* Cost & permit guides: crawl path to rewritten local pages */}
      <section id="guides" className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Remodeling Cost &amp; Permit Guides
            </h2>
            <p className="text-xl text-gray-600">
              Real price ranges and city permit rules before you call a contractor
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 mb-10">
            {costGuides.map((g) => (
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

          <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">
            Local Project Guides
          </h3>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {localGuides.map((g) => (
              <Link
                key={g.href}
                href={g.href}
                className="block bg-white p-6 rounded-lg border border-gray-200 hover:shadow-md transition"
              >
                <h4 className="text-lg font-bold text-gray-900 mb-2">{g.title}</h4>
                <p className="text-gray-700 text-sm leading-relaxed">{g.blurb}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Frequently Asked Questions */}
      <section id="faq" className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-xl text-gray-600">
              Answers to common questions about our Seattle home renovation services
            </p>
          </div>

          <div className="max-w-3xl mx-auto space-y-6">
            {homeFaqs.map((faq, index) => (
              <div
                key={index}
                className="bg-gray-50 p-6 rounded-lg border border-gray-200"
              >
                <h3 className="text-lg font-bold text-gray-900 mb-2">
                  {faq.question}
                </h3>
                <p className="text-gray-700 leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews */}
      <div id="reviews">
        <Reviews />
      </div>
    </>
  );
}
