import { CLINIC } from '../data/clinic';

function hasPlaceholder(value: unknown): boolean {
  return typeof value === 'string' && value.includes('[');
}

function prune<T>(value: T): unknown {
  if (Array.isArray(value)) {
    return value.map((item) => prune(item)).filter((item) => item !== undefined);
  }

  if (value !== null && typeof value === 'object') {
    const result: Record<string, unknown> = {};
    for (const [key, item] of Object.entries(value as Record<string, unknown>)) {
      if (hasPlaceholder(item)) continue;
      const cleaned = prune(item);
      if (cleaned === undefined) continue;
      if (
        cleaned !== null &&
        typeof cleaned === 'object' &&
        !Array.isArray(cleaned)
      ) {
        const meaningfulKeys = Object.keys(cleaned).filter((item) => !item.startsWith('@'));
        if (meaningfulKeys.length === 0) continue;
      }
      result[key] = cleaned;
    }
    return result;
  }

  if (hasPlaceholder(value)) return undefined;
  return value;
}

export function buildDentistSchema(): Record<string, unknown> {
  const raw = {
    '@context': 'https://schema.org',
    '@type': 'Dentist',
    name: CLINIC.name,
    url: CLINIC.domain,
    image: `${CLINIC.domain}/og-assad.jpg`,
    telephone: CLINIC.phone,
    priceRange: '$$$',
    address: {
      '@type': 'PostalAddress',
      streetAddress: CLINIC.addressFull,
      addressLocality: CLINIC.city,
      addressRegion: CLINIC.state,
      postalCode: CLINIC.cep,
      addressCountry: 'BR',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: CLINIC.geo.latitude,
      longitude: CLINIC.geo.longitude,
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: CLINIC.rating.value,
      reviewCount: CLINIC.rating.count,
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        opens: '08:00',
        closes: '18:00',
      },
    ],
    amenityFeature: [
      {
        '@type': 'LocationFeatureSpecification',
        name: 'Estacionamento próprio',
        value: true,
      },
    ],
    medicalSpecialty: ['Orthodontics', 'Periodontics', 'Prosthodontics', 'PediatricDentistry'],
  };

  return prune(raw) as Record<string, unknown>;
}
