import {
  SPECIALTY_CTA,
  WHATSAPP_MESSAGES,
  type CtaContext,
  type SpecialtyCtaKey,
} from '../lib/whatsapp';
import type { FaqItem } from './faq';

export type LpSlug =
  | 'dtm-bruxismo'
  | 'implantes-periodontia'
  | 'ortodontia'
  | 'harmonizacao-orofacial'
  | 'odontopediatria';

export type LpIcon =
  | 'stethoscope'
  | 'shield'
  | 'smile'
  | 'sparkles'
  | 'heart'
  | 'users'
  | 'check'
  | 'clock'
  | 'star'
  | 'car'
  | 'map-pin';

export interface LpSymptom {
  icon: LpIcon;
  title: string;
  text: string;
}

export interface LpContent {
  slug: LpSlug;
  route: string;
  specialtyKey: SpecialtyCtaKey;
  specialty: string;
  seo: {
    title: string;
    description: string;
  };
  hero: {
    eyebrow: string;
    title: string;
    subtitle: string;
  };
  doctorSlug: string;
  symptoms: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: LpSymptom[];
  };
  method: {
    eyebrow: string;
    title: string;
    subtitle: string;
    points: string[];
  };
  proof: {
    eyebrow: string;
    title: string;
    subtitle: string;
  };
  faq: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: FaqItem[];
  };
  cta: CtaContext;
}

function ctaFor(key: SpecialtyCtaKey, specialty: string): CtaContext {
  const meta = SPECIALTY_CTA[key];
  return {
    message: WHATSAPP_MESSAGES[key],
    eventName: meta.eventName,
    ctaId: meta.ctaId,
    specialty,
  };
}

export const LPS: Record<LpSlug, LpContent> = {
  'dtm-bruxismo': {
    slug: 'dtm-bruxismo',
    route: '/dtm-bruxismo',
    specialtyKey: 'dtm',
    specialty: 'dtm-bruxismo',
    seo: {
      title: 'Especialista em DTM e Bruxismo em Curitiba | Assad Odontologia',
      description:
        'Dor na face ao acordar, estalos na mandíbula ou bruxismo? Agende seu diagnóstico especializado em DTM e Dor Orofacial com a Dra. Yasmin Abdulla em Curitiba.',
    },
    hero: {
      eyebrow: 'DTM e Bruxismo · Dra. Yasmin Abdulla',
      title: 'Dor na face e estalos na mandíbula? Investigamos a causa.',
      subtitle:
        'A Dra. Yasmin Abdulla acompanha casos de DTM, bruxismo e dor orofacial com diagnóstico cuidadoso e plano individualizado, na Assad Odontologia e Saúde.',
    },
    doctorSlug: 'yasmin-abdulla',
    symptoms: {
      eyebrow: 'Sinais de atenção',
      title: 'Sintomas que merecem uma avaliação',
      subtitle:
        'Se você reconhece um ou mais destes sinais, uma avaliação especializada ajuda a entender o que está acontecendo.',
      items: [
        {
          icon: 'clock',
          title: 'Dor na face ao acordar',
          text: 'Acordar com dor na face, na mandíbula ou ao redor dos ouvidos pode indicar tensão muscular ou alteração na articulação.',
        },
        {
          icon: 'stethoscope',
          title: 'Estalos ou travamento',
          text: 'Ruídos ao abrir e fechar a boca, ou a sensação de que a mandíbula trava, merecem avaliação profissional.',
        },
        {
          icon: 'shield',
          title: 'Aperto ou ranger os dentes',
          text: 'O bruxismo pode acontecer durante o sono e passar despercebido, deixando sinais de desgaste nos dentes.',
        },
        {
          icon: 'heart',
          title: 'Dores de cabeça frequentes',
          text: 'Dores recorrentes ao acordar podem estar relacionadas à musculatura da mastigação e à qualidade do sono.',
        },
        {
          icon: 'sparkles',
          title: 'Desgaste ou sensibilidade',
          text: 'Dentes desgastados, sensíveis ou com pequenas fraturas podem ter relação com o apertamento e o bruxismo.',
        },
      ],
    },
    method: {
      eyebrow: 'Como avaliamos',
      title: 'Diagnóstico antes da indicação',
      subtitle:
        'O cuidado começa por entender a origem dos sintomas, e não apenas aliviar o desconforto.',
      points: [
        'Exame clínico da articulação e da musculatura da mastigação.',
        'Conversa sobre hábitos, sono e rotina para identificar fatores associados.',
        'Solicitação de exames de imagem somente quando indicado.',
        'Plano de cuidado explicado por etapas, com acompanhamento.',
      ],
    },
    proof: {
      eyebrow: 'Cuidado integrado',
      title: 'Um cuidado que começa pela escuta',
      subtitle:
        'A Assad Odontologia e Saúde reúne especialistas que planejam o caso em conjunto quando necessário, com estacionamento próprio e atendimento sem pressa.',
    },
    faq: {
      eyebrow: 'Dúvidas frequentes',
      title: 'Perguntas sobre DTM e bruxismo',
      subtitle: 'Respostas rápidas para ajudar você a dar o primeiro passo.',
      items: [
        {
          question: 'O que é DTM?',
          answer:
            'A disfunção temporomandibular (DTM) envolve alterações na articulação e nos músculos da mastigação. O diagnóstico é feito após avaliação clínica individual.',
        },
        {
          question: 'Bruxismo tem cura?',
          answer:
            'O bruxismo pode ter diferentes causas e é acompanhado de forma individual. O objetivo é reduzir os sintomas, proteger os dentes e acompanhar a evolução do caso.',
        },
        {
          question: 'Preciso fazer exame de imagem?',
          answer:
            'Nem sempre. O exame de imagem é solicitado quando o profissional considera necessário para complementar o diagnóstico.',
        },
        {
          question: 'Como agendar uma avaliação?',
          answer:
            'Fale com a nossa equipe pelo WhatsApp. Ela explica como funciona o atendimento e ajuda a escolher o melhor horário para você.',
        },
      ],
    },
    cta: ctaFor('dtm', 'dtm-bruxismo'),
  },

  'implantes-periodontia': {
    slug: 'implantes-periodontia',
    route: '/implantes-periodontia',
    specialtyKey: 'implantes',
    specialty: 'implantes-periodontia',
    seo: {
      title: 'Implantes Dentários e Periodontia em Curitiba | Assad Odontologia',
      description:
        'Volte a mastigar e sorrir com segurança. Planejamento integrado de Periodontia e Implantes Dentários particulares com o Dr. Fábio Furquim em Curitiba.',
    },
    hero: {
      eyebrow: 'Implantes e Periodontia · Dr. Fábio Furquim',
      title: 'Gengiva e osso saudáveis para mastigar e sorrir com segurança',
      subtitle:
        'O Dr. Fábio Furquim planeja periodontia e implantes de forma integrada, considerando a saúde da gengiva, do osso e as necessidades de cada paciente.',
    },
    doctorSlug: 'fabio-furquim',
    symptoms: {
      eyebrow: 'Sinais de atenção',
      title: 'Quando avaliar a saúde periodontal',
      subtitle:
        'A saúde da gengiva e do osso que sustentam os dentes pede atenção antes que os sintomas avancem.',
      items: [
        {
          icon: 'heart',
          title: 'Sangramento na gengiva',
          text: 'Sangramento ao escovar ou passar fio dental pode ser um sinal de inflamação gengival.',
        },
        {
          icon: 'sparkles',
          title: 'Gengiva retraída',
          text: 'A retração da gengiva pode expor a raiz dos dentes e aumentar a sensibilidade.',
        },
        {
          icon: 'shield',
          title: 'Dentes com mobilidade',
          text: 'A sensação de que os dentes estão moles pode indicar perda de suporte ósseo.',
        },
        {
          icon: 'stethoscope',
          title: 'Perda de um ou mais dentes',
          text: 'A ausência de dentes pode afetar a mastigação e a saúde dos dentes vizinhos.',
        },
        {
          icon: 'users',
          title: 'Dificuldade para mastigar',
          text: 'Próteses antigas ou desconfortáveis também merecem uma avaliação cuidadosa.',
        },
      ],
    },
    method: {
      eyebrow: 'Como planejamos',
      title: 'Periodontia e implantes no mesmo plano',
      subtitle:
        'A saúde da gengiva e do osso é avaliada antes de indicar qualquer reabilitação.',
      points: [
        'Avaliação clínica da gengiva, dos dentes e do osso de suporte.',
        'Exames de imagem quando necessários para o planejamento.',
        'Definição das etapas do tratamento com clareza.',
        'Acompanhamento após o procedimento e orientação de cuidados.',
      ],
    },
    proof: {
      eyebrow: 'Planejamento integrado',
      title: 'Decisões baseadas no seu caso',
      subtitle:
        'Cada boca tem uma história. Por isso, o planejamento é individual e integrado à rotina da clínica, com especialistas que conversam entre si.',
    },
    faq: {
      eyebrow: 'Dúvidas frequentes',
      title: 'Perguntas sobre implantes e periodontia',
      subtitle: 'Informação para você chegar à avaliação com mais segurança.',
      items: [
        {
          question: 'O implante dentário dói?',
          answer:
            'O procedimento é realizado com anestesia e o pós-operatório é acompanhado pela equipe. Cada paciente recebe orientações específicas para o seu caso.',
        },
        {
          question: 'Todo caso precisa de enxerto?',
          answer:
            'Não. A necessidade de enxerto é definida após a avaliação clínica e dos exames de imagem, quando o profissional identifica essa necessidade.',
        },
        {
          question: 'O que a periodontia trata?',
          answer:
            'A periodontia cuida dos tecidos que sustentam os dentes, como a gengiva e o osso. O tratamento é definido após avaliação individual.',
        },
        {
          question: 'Quanto tempo dura o tratamento?',
          answer:
            'O tempo varia conforme o caso, o número de dentes envolvidos e a resposta de cada paciente. O plano com as etapas é explicado na avaliação.',
        },
      ],
    },
    cta: ctaFor('implantes', 'implantes-periodontia'),
  },

  ortodontia: {
    slug: 'ortodontia',
    route: '/ortodontia',
    specialtyKey: 'ortodontia',
    specialty: 'ortodontia',
    seo: {
      title: 'Ortodontia em Curitiba para Adultos e Crianças | Assad Odontologia',
      description:
        'Ortodontia com diagnóstico funcional e precisão em Curitiba. Planejamento individualizado com o Dr. Rodrigo Assad em clínica particular com estacionamento.',
    },
    hero: {
      eyebrow: 'Ortodontia · Dr. Rodrigo Assad',
      title: 'Ortodontia para crianças e adultos, além do alinhamento dos dentes',
      subtitle:
        'O Dr. Rodrigo Assad avalia a função da mordida e o desenvolvimento facial para planejar um tratamento individualizado, com acompanhamento próximo.',
    },
    doctorSlug: 'rodrigo-assad',
    symptoms: {
      eyebrow: 'Sinais de atenção',
      title: 'Quando considerar uma avaliação ortodôntica',
      subtitle:
        'A ortodontia não se resume à estética: ela também acompanha a função da mordida e o desenvolvimento da face.',
      items: [
        {
          icon: 'smile',
          title: 'Dentes tortos ou espaçados',
          text: 'O desalinhamento pode dificultar a higiene e influenciar a mordida.',
        },
        {
          icon: 'stethoscope',
          title: 'Mordida aberta, cruzada ou profunda',
          text: 'Alterações na mordida merecem avaliação para entender a função e o desenvolvimento.',
        },
        {
          icon: 'users',
          title: 'Dificuldade para mastigar ou falar',
          text: 'A posição dos dentes e da mandíbula pode interferir em funções do dia a dia.',
        },
        {
          icon: 'heart',
          title: 'Hábitos como chupar dedo',
          text: 'Hábitos infantis podem influenciar o posicionamento dos dentes e o crescimento facial.',
        },
        {
          icon: 'check',
          title: 'Acompanhamento na infância',
          text: 'A avaliação precoce ajuda a identificar o momento certo de intervir, quando necessário.',
        },
      ],
    },
    method: {
      eyebrow: 'Como planejamos',
      title: 'Diagnóstico funcional e plano individual',
      subtitle:
        'O planejamento considera não só o alinhamento dos dentes, mas também a mordida, a face e os hábitos do paciente.',
      points: [
        'Avaliação clínica da mordida, dos dentes e da função.',
        'Análise do desenvolvimento facial em crianças e adolescentes.',
        'Exames de imagem quando indicados.',
        'Apresentação das etapas e das opções de tratamento.',
      ],
    },
    proof: {
      eyebrow: 'Acompanhamento próximo',
      title: 'Um plano que respeita o tempo de cada paciente',
      subtitle:
        'A equipe acompanha a evolução do caso e ajusta o plano conforme necessário, mantendo o paciente informado em cada etapa.',
    },
    faq: {
      eyebrow: 'Dúvidas frequentes',
      title: 'Perguntas sobre ortodontia',
      subtitle: 'Entenda melhor como funciona a avaliação e o acompanhamento.',
      items: [
        {
          question: 'Qual a idade ideal para a primeira avaliação?',
          answer:
            'A avaliação pode começar na infância, quando o profissional consegue acompanhar o desenvolvimento da mordida e da face. Cada caso tem o seu momento.',
        },
        {
          question: 'Aparelho fixo ou alinhador?',
          answer:
            'A escolha depende do diagnóstico, do objetivo do tratamento e da rotina do paciente. As opções são apresentadas após a avaliação.',
        },
        {
          question: 'O tratamento ortodôntico dói?',
          answer:
            'É comum sentir algum desconforto nos primeiros dias e nos ajustes, mas cada paciente tem uma experiência diferente. A equipe orienta sobre o que esperar.',
        },
        {
          question: 'Quanto tempo dura o tratamento?',
          answer:
            'O tempo varia conforme a complexidade do caso e a resposta de cada paciente. O plano com as etapas é explicado na avaliação.',
        },
      ],
    },
    cta: ctaFor('ortodontia', 'ortodontia'),
  },

  'harmonizacao-orofacial': {
    slug: 'harmonizacao-orofacial',
    route: '/harmonizacao-orofacial',
    specialtyKey: 'hof',
    specialty: 'harmonizacao-orofacial',
    seo: {
      title: 'Harmonização Orofacial Natural em Curitiba | Assad Odontologia',
      description:
        'Harmonização Orofacial consciente e toxina botulínica preventiva em Curitiba com a Dra. Márcia Assad. Naturalidade e respeito à sua identidade facial.',
    },
    hero: {
      eyebrow: 'Harmonização Orofacial · Dra. Márcia Assad',
      title: 'Harmonização orofacial natural, com respeito à sua identidade',
      subtitle:
        'A Dra. Márcia Assad conduz uma abordagem preventiva e individualizada, com planos que respeitam as características e a expressão do seu rosto.',
    },
    doctorSlug: 'marcia-assad',
    symptoms: {
      eyebrow: 'Sinais de atenção',
      title: 'Quando considerar uma avaliação',
      subtitle:
        'A harmonização orofacial pode ser indicada para diferentes objetivos, sempre a partir de uma avaliação individual.',
      items: [
        {
          icon: 'sparkles',
          title: 'Incômodo com a expressão facial',
          text: 'A avaliação ajuda a entender o que incomoda e quais recursos fazem sentido para o seu caso.',
        },
        {
          icon: 'smile',
          title: 'Linhas de expressão',
          text: 'A abordagem preventiva pode ser conversada de forma individual, respeitando a naturalidade.',
        },
        {
          icon: 'users',
          title: 'Assimetrias e contorno',
          text: 'Pequenas diferenças de contorno podem ser avaliadas com cuidado e planejamento.',
        },
        {
          icon: 'heart',
          title: 'Tensão muscular',
          text: 'A avaliação da musculatura facial faz parte de um plano consciente e integrado.',
        },
        {
          icon: 'check',
          title: 'Prevenção e cuidado',
          text: 'O acompanhamento pode fazer parte de uma rotina de cuidado com a face ao longo do tempo.',
        },
      ],
    },
    method: {
      eyebrow: 'Como planejamos',
      title: 'Naturalidade antes de tudo',
      subtitle:
        'O plano é construído a partir da avaliação facial, da conversa sobre expectativas e do respeito às características de cada pessoa.',
      points: [
        'Avaliação facial completa e individualizada.',
        'Conversa sobre objetivos, histórico e expectativas.',
        'Plano conservador, explicado com clareza.',
        'Acompanhamento e orientações de cuidado.',
      ],
    },
    proof: {
      eyebrow: 'Cuidado consciente',
      title: 'Uma abordagem que respeita você',
      subtitle:
        'A Assad Odontologia e Saúde integra a harmonização orofacial ao cuidado com a saúde bucal, com uma equipe que acompanha o seu caso de perto.',
    },
    faq: {
      eyebrow: 'Dúvidas frequentes',
      title: 'Perguntas sobre harmonização orofacial',
      subtitle: 'Entenda como funciona a avaliação e o planejamento.',
      items: [
        {
          question: 'O que é harmonização orofacial?',
          answer:
            'É uma área que busca equilibrar os tecidos e as estruturas da face, sempre a partir de uma avaliação individual e de um plano consciente.',
        },
        {
          question: 'O resultado fica natural?',
          answer:
            'O planejamento respeita as características de cada rosto. A conversa sobre expectativas e a avaliação profissional são partes essenciais do processo.',
        },
        {
          question: 'Preciso de avaliação antes?',
          answer:
            'Sim. A avaliação é o primeiro passo para entender o seu caso e definir se existe indicação, além de explicar as opções com clareza.',
        },
        {
          question: 'Com que frequência devo voltar?',
          answer:
            'A frequência depende do plano definido na avaliação e do acompanhamento indicado para o seu caso.',
        },
      ],
    },
    cta: ctaFor('hof', 'harmonizacao-orofacial'),
  },

  odontopediatria: {
    slug: 'odontopediatria',
    route: '/odontopediatria',
    specialtyKey: 'odped',
    specialty: 'odontopediatria',
    seo: {
      title: 'Odontopediatria em Curitiba Sem Trauma | Assad Odontologia',
      description:
        'Atendimento odontopediátrico acolhedor e preventivo no ritmo da criança em Curitiba com a Dra. Márcia Assad. Estacionamento próprio no local.',
    },
    hero: {
      eyebrow: 'Odontopediatria · Dra. Márcia Assad',
      title: 'Odontopediatria acolhedora, no ritmo da criança',
      subtitle:
        'A Dra. Márcia Assad atende crianças com escuta e prevenção, construindo uma relação tranquila com o dentista desde a primeira consulta.',
    },
    doctorSlug: 'marcia-assad',
    symptoms: {
      eyebrow: 'Sinais de atenção',
      title: 'Quando levar a criança ao dentista',
      subtitle:
        'A primeira consulta pode acontecer antes de qualquer queixa. O acompanhamento preventivo ajuda a criança a se familiarizar com o ambiente.',
      items: [
        {
          icon: 'star',
          title: 'Primeira consulta',
          text: 'Um primeiro contato tranquilo ajuda a criança a conhecer o consultório e a equipe.',
        },
        {
          icon: 'heart',
          title: 'Medo ou ansiedade',
          text: 'Acolhimento e explicações no ritmo da criança fazem parte do atendimento.',
        },
        {
          icon: 'stethoscope',
          title: 'Manchas, dor ou sensibilidade',
          text: 'Sintomas merecem avaliação para identificar a causa e orientar o cuidado.',
        },
        {
          icon: 'smile',
          title: 'Hábitos como chupeta e mamadeira',
          text: 'A conversa com os responsáveis ajuda a orientar hábitos que influenciam a saúde bucal.',
        },
        {
          icon: 'check',
          title: 'Prevenção e orientação',
          text: 'Higiene, alimentação e consultas de rotina fazem parte do cuidado com a infância.',
        },
      ],
    },
    method: {
      eyebrow: 'Como acolhemos',
      title: 'Confiança construída aos poucos',
      subtitle:
        'O atendimento infantil começa pela escuta da criança e dos responsáveis, com explicações simples e respeito ao tempo de cada um.',
      points: [
        'Conversa com a criança e os responsáveis antes do exame.',
        'Atendimento no ritmo da criança, com linguagem acolhedora.',
        'Orientação de higiene e prevenção para a rotina da família.',
        'Acompanhamento do crescimento e do desenvolvimento bucal.',
      ],
    },
    proof: {
      eyebrow: 'Atendimento em família',
      title: 'Um lugar para todas as gerações',
      subtitle:
        'A clínica atende crianças, adultos e idosos, com especialistas para cada fase e uma equipe que ajuda a organizar a agenda da família.',
    },
    faq: {
      eyebrow: 'Dúvidas frequentes',
      title: 'Perguntas sobre odontopediatria',
      subtitle: 'Orientações para a primeira consulta e para a rotina de cuidado.',
      items: [
        {
          question: 'Qual a idade da primeira consulta?',
          answer:
            'O primeiro contato pode acontecer cedo, ainda na primeira infância. A equipe orienta o melhor momento de acordo com a situação da criança.',
        },
        {
          question: 'Como preparar a criança para a consulta?',
          answer:
            'Conversar com tranquilidade, evitar promessas sobre o atendimento e explicar que o dentista vai cuidar dos dentes são formas de ajudar.',
        },
        {
          question: 'Vocês atendem crianças com medo?',
          answer:
            'Sim. O acolhimento e o ritmo da criança fazem parte do atendimento, com explicações simples e paciência.',
        },
        {
          question: 'Com que frequência devo voltar?',
          answer:
            'A frequência é definida pelo profissional após a avaliação, considerando a saúde bucal e as necessidades de cada criança.',
        },
      ],
    },
    cta: ctaFor('odped', 'odontopediatria'),
  },
};

export function getLp(slug: LpSlug): LpContent {
  return LPS[slug];
}
