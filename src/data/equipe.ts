import type { ImageMetadata } from 'astro';

const doctorFiles = import.meta.glob('../assets/equipe/*.{jpg,jpeg,png,webp}', {
  eager: true,
  import: 'default',
}) as Record<string, ImageMetadata>;

function photo(slug: string): ImageMetadata | undefined {
  return (
    doctorFiles[`../assets/equipe/${slug}.jpg`] ??
    doctorFiles[`../assets/equipe/${slug}.jpeg`] ??
    doctorFiles[`../assets/equipe/${slug}.png`] ??
    doctorFiles[`../assets/equipe/${slug}.webp`]
  );
}

export interface Doctor {
  slug: string;
  name: string;
  specialty: string;
  cro: string;
  bio: string;
  bioExtra?: string;
  photo?: ImageMetadata;
}

export const EQUIPE: Doctor[] = [
  {
    slug: 'rodrigo-assad',
    name: 'Dr. Rodrigo Assad',
    specialty: 'Ortodontia',
    cro: 'CRO-PR [PREENCHER]',
    bio: 'Atende crianças e adultos com foco em diagnóstico funcional e em planos de tratamento individualizados.',
    photo: photo('rodrigo-assad'),
  },
  {
    slug: 'yasmin-abdulla',
    name: 'Dra. Yasmin Abdulla',
    specialty: 'DTM e Dor Orofacial',
    cro: 'CRO-PR [PREENCHER]',
    bio: 'Dedica-se ao diagnóstico e ao cuidado de DTM, bruxismo e dor orofacial, investigando a origem dos sintomas.',
    photo: photo('yasmin-abdulla'),
  },
  {
    slug: 'fabio-furquim',
    name: 'Dr. Fábio Furquim',
    specialty: 'Implantes e Periodontia',
    cro: 'CRO-PR [PREENCHER]',
    bio: 'Conduz o planejamento integrado de periodontia e implantes dentários, do cuidado com a gengiva à reabilitação.',
    photo: photo('fabio-furquim'),
  },
  {
    slug: 'marcia-assad',
    name: 'Dra. Márcia Assad',
    specialty: 'Harmonização Orofacial e Odontopediatria',
    cro: 'CRO-PR [PREENCHER]',
    bio: 'Atua na harmonização orofacial preventiva e natural e no atendimento odontopediátrico acolhedor.',
    photo: photo('marcia-assad'),
  },
];

export function getDoctor(slug: string): Doctor | undefined {
  return EQUIPE.find((doctor) => doctor.slug === slug);
}
