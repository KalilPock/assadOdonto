import type { ImageMetadata } from 'astro';

const bannerFiles = import.meta.glob('../assets/banners/*.jpg', {
  eager: true,
  import: 'default',
}) as Record<string, ImageMetadata>;

export const BANNER_ALTS: Record<string, string> = {
  'dtm-bruxismo': 'Mulher com a mão no rosto, sentindo desconforto na região da mandíbula',
  'implantes-periodontia': 'Homem de meia-idade sorrindo em ambiente claro',
  'ortodontia': 'Sorriso de mulher em ambiente claro',
  'harmonizacao-orofacial': 'Mulher com expressão serena e a mão no rosto',
  'odontopediatria': 'Criança sorrindo em ambiente claro e acolhedor',
};

export function getBanner(slug: string): ImageMetadata | undefined {
  return bannerFiles[`../assets/banners/${slug}.jpg`];
}
