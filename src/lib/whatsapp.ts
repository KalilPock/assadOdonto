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

export function buildSpecialtyMessage(specialty: string, doctor: string): string {
  return `Olá! Vim pelo site da Assad Odontologia e gostaria de agendar uma avaliação em ${specialty} com ${doctor}.`;
}

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${CLINIC.whatsapp}?text=${encodeURIComponent(message)}`;
}
