import { CLINIC } from '../data/clinic';

export const WHATSAPP_MESSAGES = {
  home: 'Olá! Vim pelo site da Assad Odontologia e gostaria de agendar uma avaliação.',
  dtm: 'Olá! Vim pela página de DTM e Bruxismo e gostaria de agendar uma avaliação com a Dra. Yasmin.',
  implantes:
    'Olá! Vim pela página de Implantes e Periodontia e gostaria de agendar um planejamento com o Dr. Fábio.',
  ortodontia:
    'Olá! Vim pela página de Ortodontia e gostaria de agendar uma avaliação com o Dr. Rodrigo.',
  hof: 'Olá! Vim pela página de Harmonização Orofacial e gostaria de agendar uma avaliação com a Dra. Márcia.',
  odped:
    'Olá! Vim pela página de Odontopediatria e gostaria de agendar a consulta preventiva do meu filho com a Dra. Márcia.',
} as const;

export interface CtaContext {
  message: string;
  eventName: string;
  ctaId: string;
  specialty: string;
}

export const HOME_CTA: CtaContext = {
  message: WHATSAPP_MESSAGES.home,
  eventName: 'click_whatsapp_home',
  ctaId: 'cta-wa-home',
  specialty: 'home',
};

export type SpecialtyCtaKey = Exclude<keyof typeof WHATSAPP_MESSAGES, 'home'>;

export const SPECIALTY_CTA: Record<
  SpecialtyCtaKey,
  { eventName: string; ctaId: string }
> = {
  dtm: { eventName: 'click_whatsapp_dtm', ctaId: 'cta-wa-dtm' },
  implantes: { eventName: 'click_whatsapp_implantes', ctaId: 'cta-wa-implantes' },
  ortodontia: { eventName: 'click_whatsapp_ortodontia', ctaId: 'cta-wa-ortodontia' },
  hof: { eventName: 'click_whatsapp_hof', ctaId: 'cta-wa-hof' },
  odped: { eventName: 'click_whatsapp_odped', ctaId: 'cta-wa-odped' },
};

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${CLINIC.whatsapp}?text=${encodeURIComponent(message)}`;
}
