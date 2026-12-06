import type { ImageMetadata } from 'astro';

const clinicFiles = import.meta.glob('../assets/clinica/*.{jpg,jpeg,png,webp}', {
  eager: true,
  import: 'default',
}) as Record<string, ImageMetadata>;

function image(name: string): ImageMetadata | undefined {
  return clinicFiles[`../assets/clinica/${name}`];
}

export const CLINIC_IMAGES = {
  fachada: image('fachada.jpg'),
  recepcao: image('recepcao.jpg'),
  salaDeEspera: image('sala-de-espera.jpg'),
  consultorio1: image('consultorio-1.jpg'),
  consultorio2: image('consultorio-2.jpg'),
  consultorio3: image('consultorio-3.jpg'),
  laboratorio: image('laboratorio.jpg'),
  estacionamento: image('estacionamento.jpg'),
};

export interface StructureSlot {
  key: keyof typeof CLINIC_IMAGES;
  label: string;
  alt: string;
  ratio: string;
  ratioMd?: string;
  span?: string;
}

export const ESTRUTURA_SLOTS: StructureSlot[] = [
  {
    key: 'consultorio1',
    label: 'Consultório',
    alt: 'Consultório odontológico da Assad Odontologia e Saúde',
    ratio: '4/3',
    span: 'md:col-span-2',
  },
  {
    key: 'consultorio2',
    label: 'Consultório',
    alt: 'Consultório com cadeira odontológica',
    ratio: '1/1',
  },
  {
    key: 'consultorio3',
    label: 'Consultório',
    alt: 'Consultório da clínica preparado para atendimento',
    ratio: '1/1',
  },
  {
    key: 'laboratorio',
    label: 'Laboratório',
    alt: 'Laboratório de prótese da clínica',
    ratio: '4/3',
    ratioMd: '16/10',
  },
  {
    key: 'estacionamento',
    label: 'Estacionamento próprio',
    alt: 'Estacionamento próprio da clínica',
    ratio: '4/3',
    ratioMd: '16/10',
  },
];

export const TOUR_VIDEO = {
  src: '/videos/tour-clinica.mp4',
  poster: '/videos/tour-clinica-poster.webp',
  label: 'Tour pela clínica',
  alt: 'Vídeo de apresentação dos ambientes da clínica',
};
