/**
 * Single source for business identity: schema.org markup, footer and header.
 * Address, hours, phone, Facebook and Instagram mirror the Google Business
 * Profile; the license is the WA L&I record (active until 2028-02-16).
 */
import { BUSINESS_NAME, PHONE_NUMBER } from '@/lib/utils';

export const SITE_URL = 'https://www.topvolk.org';

export const ADDRESS = {
  street: '204 111th Ave NE',
  city: 'Bellevue',
  region: 'WA',
  postalCode: '98004',
  country: 'US',
};

// US Census geocoder match for the street address.
export const GEO = { latitude: '47.612338', longitude: '-122.192227' };

export const LICENSE = {
  number: 'TOPVOCL767CW',
  verifyUrl: 'https://secure.lni.wa.gov/verify/Detail.aspx?UBI=605386295&LIC=TOPVOCL767CW&SAW=',
};

export const PROFILES = [
  { name: 'Google', url: 'https://maps.google.com/maps?cid=16152538236464394971' },
  { name: 'BBB', url: 'https://www.bbb.org/us/wa/bellevue/profile/remodel-contractors/topvolk-construction-llc-1296-1000187704' },
  { name: 'Angi', url: 'https://www.angi.com/companylist/us/wa/renton/jj-reviews-143748929.htm' },
  { name: 'Facebook', url: 'https://www.facebook.com/115500008121019' },
  { name: 'Instagram', url: 'https://www.instagram.com/topvolk_construction' },
];

export const AREA_SERVED_CITIES = [
  'Bellevue',
  'Seattle',
  'Kirkland',
  'Redmond',
  'Renton',
  'Issaquah',
  'Newcastle',
  'Sammamish',
  'Tukwila',
  'Maple Valley',
];

export function postalAddressSchema() {
  return {
    '@type': 'PostalAddress',
    streetAddress: ADDRESS.street,
    addressLocality: ADDRESS.city,
    addressRegion: ADDRESS.region,
    postalCode: ADDRESS.postalCode,
    addressCountry: ADDRESS.country,
  };
}

/** Nested reference to the business, always with name and address. */
export function businessRef() {
  return {
    '@type': 'GeneralContractor',
    '@id': `${SITE_URL}#business`,
    name: BUSINESS_NAME,
    telephone: PHONE_NUMBER,
    url: SITE_URL,
    image: `${SITE_URL}/logo.png`,
    priceRange: '$$',
    address: postalAddressSchema(),
  };
}

export function licenseCredentialSchema() {
  return {
    '@type': 'EducationalOccupationalCredential',
    credentialCategory: 'license',
    name: 'Washington State General Contractor License',
    identifier: LICENSE.number,
    url: LICENSE.verifyUrl,
    recognizedBy: {
      '@type': 'GovernmentOrganization',
      name: 'Washington State Department of Labor & Industries',
      url: 'https://lni.wa.gov',
    },
  };
}
