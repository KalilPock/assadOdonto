export interface Review {
  author: string;
  rating: number;
  text: string;
  pending?: boolean;
}

export const REVIEWS: Review[] = [
  {
    author: '[DEPOIMENTO REAL PENDENTE]',
    rating: 5,
    text: '[DEPOIMENTO REAL PENDENTE]',
    pending: true,
  },
  {
    author: '[DEPOIMENTO REAL PENDENTE]',
    rating: 5,
    text: '[DEPOIMENTO REAL PENDENTE]',
    pending: true,
  },
  {
    author: '[DEPOIMENTO REAL PENDENTE]',
    rating: 5,
    text: '[DEPOIMENTO REAL PENDENTE]',
    pending: true,
  },
];
