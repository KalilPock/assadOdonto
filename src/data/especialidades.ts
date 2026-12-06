import type { SpecialtyCtaKey } from '../lib/whatsapp';

export interface Specialty {
  slug: string;
  title: string;
  doctor: string;
  description: string;
  route: string;
  icon: 'stethoscope' | 'shield' | 'smile' | 'sparkles' | 'heart';
  ctaKey: SpecialtyCtaKey;
  lpReady: boolean;
}

export const ESPECIALIDADES: Specialty[] = [
  {
    slug: 'dtm-bruxismo',
    title: 'DTM e Bruxismo',
    doctor: 'Dra. Yasmin Abdulla',
    description:
      'Dor na face ao acordar, estalos na mandíbula ou dentes que desgastam durante o sono? Investigamos a origem do problema e indicamos o cuidado adequado ao seu caso.',
    route: '/dtm-bruxismo',
    icon: 'stethoscope',
    ctaKey: 'dtm',
    lpReady: false,
  },
  {
    slug: 'implantes-periodontia',
    title: 'Implantes e Periodontia',
    doctor: 'Dr. Fábio Furquim',
    description:
      'Gengiva e osso saudáveis são a base para mastigar e sorrir com segurança. Planejamos periodontia e implantes de forma integrada.',
    route: '/implantes-periodontia',
    icon: 'shield',
    ctaKey: 'implantes',
    lpReady: false,
  },
  {
    slug: 'ortodontia',
    title: 'Ortodontia',
    doctor: 'Dr. Rodrigo Assad',
    description:
      'Diagnóstico funcional e planejamento individualizado para crianças e adultos, olhando além do alinhamento dos dentes.',
    route: '/ortodontia',
    icon: 'smile',
    ctaKey: 'ortodontia',
    lpReady: false,
  },
  {
    slug: 'harmonizacao-orofacial',
    title: 'Harmonização Orofacial',
    doctor: 'Dra. Márcia Assad',
    description:
      'Abordagem preventiva e natural, que respeita as características e a identidade do seu rosto.',
    route: '/harmonizacao-orofacial',
    icon: 'sparkles',
    ctaKey: 'hof',
    lpReady: false,
  },
  {
    slug: 'odontopediatria',
    title: 'Odontopediatria',
    doctor: 'Dra. Márcia Assad',
    description:
      'Consultas acolhedoras e preventivas, no ritmo da criança, para construir desde cedo uma boa relação com o dentista.',
    route: '/odontopediatria',
    icon: 'heart',
    ctaKey: 'odped',
    lpReady: false,
  },
];
