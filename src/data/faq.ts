export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'A clínica atende convênios?',
    answer:
      'Nosso atendimento é particular. Se o seu plano oferece reembolso, nossa equipe pode orientar sobre a documentação pelo WhatsApp.',
  },
  {
    question: 'Existe estacionamento?',
    answer:
      'Sim. A clínica possui estacionamento próprio no local, para você chegar e sair com tranquilidade.',
  },
  {
    question: 'Posso saber os valores antes da avaliação?',
    answer:
      'Cada tratamento depende de um diagnóstico individual, por isso os valores só podem ser indicados com segurança após a avaliação com o especialista. Pelo WhatsApp, nossa equipe explica como funciona o atendimento e ajuda a escolher o melhor horário.',
  },
  {
    question: 'Vocês atendem a família toda?',
    answer:
      'Sim. Atendemos crianças, adultos e idosos, com especialistas para cada fase. Nossa equipe ajuda a organizar a agenda da família.',
  },
];
