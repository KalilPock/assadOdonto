export interface Review {
  author: string;
  rating: number;
  text: string;
  pending?: boolean;
}

export const REVIEWS: Review[] = [
  {
    author: 'Gerllany Sousa',
    rating: 5,
    text: 'Clínica Assad Odontologia e Saúde é excelente! A Dra. Alessandra, que é endocrinopediatra, acompanha minha filha há anos e é maravilhosa — sempre muito atenciosa e cuidadosa. O atendimento da clínica também é ótimo, somos sempre muito bem recebidas. Recomendo de coração! 💛',
    pending: false,
  },
  {
    author: 'Simone Silverio',
    rating: 5,
    text: 'Minha experiência na Clínica Assad, em Curitiba, foi excelente! Desde a recepção até o atendimento médico, fui muito bem acolhida, com atenção, respeito e profissionalismo. A equipe transmite segurança e confiança, além de proporcionar um ambiente agradável e acolhedor. Estou muito satisfeita com o atendimento e recomendo a clínica!',
    pending: false,
  },
  {
    author: 'Mona Tullio',
    rating: 5,
    text: 'Sou cliente da querida Dra Márcia Assad uma excelenteeee profissional e além de tudo humana e amada. A clínica é espetacular, atendimento impecável começando já na recepção pela Roberta. Prestativa, atenciosa e competente.\nParabénssssss a toda equipe Assad Odontologia e Saúde.',
    pending: false,
  },
  {
    author: 'Yohanna Stogmuller',
    rating: 5,
    text: 'Nossa primeira consulta foi maravilhosa! Dra Marcia extremamente paciente e carinhosa com nossa bebê. Explicou cada detalhe de como devemos cuidar da saúde bucal dela com toda sabedoria e paciência. 💖',
    pending: false,
  },
];
