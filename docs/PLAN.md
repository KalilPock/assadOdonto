# PLAN.md — Landing Page Assad Odontologia e Saúde

> Plano de execução para agente de código (OpenCode). Stack: Astro 5 + Tailwind CSS v4 (`@tailwindcss/vite`) + TypeScript strict. Fonte da verdade do cliente: `Briefing_Tecnico_Desenvolvedor_Site_Assad_Odontologia.docx` (Lumark & Co., v1.0, nov/2026).

---

## 0. Regras globais para o agente (leia antes de CADA etapa)

1. Leia `AGENTS.md` e este arquivo. Execute **uma etapa por vez**, na ordem da seção 6. Ao terminar, rode `npm run build`, liste os arquivos alterados e **pare** para aprovação.
2. **Escopo deste plano:** Home (`/`), `/politica-de-privacidade`, `/404` e as 5 landing pages (`/dtm-bruxismo`, `/implantes-periodontia`, `/ortodontia`, `/harmonizacao-orofacial`, `/odontopediatria`). A partir de dez/2026 o escopo foi ampliado conforme `docs/escopo-lucas.md`; o acompanhamento está na seção 8.
3. **Nunca invente dados do cliente** (telefone, endereço, CEP, CRO, horários, depoimentos, valores). Use os placeholders `[PREENCHER]` centralizados em `src/data/clinic.ts`.
4. **Nunca use Lorem Ipsum.** Todo texto da Home vem da seção 3 deste plano; a copy das LPs vem de `src/data/lps.ts` (rascunho, depende de aprovação da Lumark).
5. **Termos proibidos** em qualquer texto, `alt`, meta tag ou schema: "grátis", "gratuito", "promoção", "desconto", "orçamento", tabela de preços, promessa de cura ou de resultado garantido.
6. **Dependências:** só adicione `@fontsource/playfair-display` e `@fontsource/plus-jakarta-sans`. Nada de jQuery, Slick, FontAwesome ou CDN. Nenhum script de terceiros no código: GA4, Meta Pixel e Google Ads entram **somente via GTM**.
7. **Antes de editar um arquivo existente, leia-o** e preserve o que for reaproveitável (estrutura, classes, animações `.animate-on-scroll` etc.).
8. **Mobile-first** desde o CSS base. Um único `<h1>` por rota. HTML semântico (`header`, `main`, `section`, `article`, `footer`).
9. Mantenha as convenções do `AGENTS.md`: links de âncora `#secao` na home e `/#secao` em subpáginas; UI em pt-BR; animações de scroll via `IntersectionObserver` do `Layout.astro`.
10. Respeite `prefers-reduced-motion` em qualquer animação nova.

---

## 1. Tokens de Design (Tailwind v4)

### 1.1 Cores

| Token Tailwind | Hex | Uso |
|---|---|---|
| `cream` | `#FAF8F4` | Fundo principal (off-white arquitetônico) |
| `sand` | `#F2EDE4` | Seções alternadas, badges, FAQ |
| `graphite` | `#1E1E1E` | Top bar, CTA final, rodapé; também texto de títulos |
| `gold` | `#B58932` | Marca: ícones, estrelas, detalhes, bordas de destaque. **Não usar como fundo de botão com texto branco** (contraste ~3,2:1) |
| `gold-strong` | `#7A5A18` | Fundo do botão primário com texto branco (~6,4:1) e texto de eyebrow (~6:1 sobre cream/sand). Escurecido de `#8F691F` no QA com axe-core; **não reverter** |
| `espresso` | `#4A3728` | Hover do botão primário, texto de ênfase |
| `ink` | `#1E1E1E` | Texto de títulos |
| `body` | `#555555` | Texto corrido (~7:1 sobre `cream`) |
| `line` | `#E2DACB` | Bordas sutis de cards, divisórias |

> O briefing sugere `#B58932` no botão. Pelo próprio item de acessibilidade (WCAG AA, 4,5:1), o botão primário usa `gold-strong` (`#7A5A18`, mais escuro que as sugestões `#9B7222`/`#8F691F` do briefing, após o QA com axe-core) com texto branco. Pedir à Lumark que confirme no Figma. `gold` fica para elementos decorativos e texto grande sobre fundo escuro.

### 1.2 Tipografia (self-hosted, compatível com a CSP `font-src 'self'`)

- **Títulos:** Playfair Display, pesos 600 e 700.
- **Texto/UI:** Plus Jakarta Sans, pesos 400, 500, 600 e 700. Fallback: Inter, `system-ui`.
- Importar apenas o subset `latin` de cada peso (cobre acentos do português).

| Elemento | Estilo |
|---|---|
| H1 | serif 600, `clamp(2.25rem, 5vw, 3.5rem)`, `leading-[1.1]`, `text-ink` |
| H2 | serif 600, `clamp(1.75rem, 3.5vw, 2.5rem)`, `leading-tight`, `text-ink` |
| H3 | sans 600, `1.125rem` a `1.25rem`, `text-ink` |
| Corpo | sans 400, `1rem/1.65`, `text-body` (lead: `1.125rem`) |
| Eyebrow | sans 600, `text-xs uppercase tracking-[0.14em] text-gold-strong` |

### 1.3 Código base (`src/styles/global.css`)

Mantenha as regras existentes (`.privacy-policy`, animações) e acrescente/ajuste:

```css
@import "tailwindcss";
@import "@fontsource/playfair-display/latin-600.css";
@import "@fontsource/playfair-display/latin-700.css";
@import "@fontsource/plus-jakarta-sans/latin-400.css";
@import "@fontsource/plus-jakarta-sans/latin-500.css";
@import "@fontsource/plus-jakarta-sans/latin-600.css";
@import "@fontsource/plus-jakarta-sans/latin-700.css";

@theme {
  --color-cream: #FAF8F4;
  --color-sand: #F2EDE4;
  --color-graphite: #1E1E1E;
  --color-gold: #B58932;
  --color-gold-strong: #7A5A18;
  --color-espresso: #4A3728;
  --color-ink: #1E1E1E;
  --color-body: #555555;
  --color-line: #E2DACB;

  --font-serif: "Playfair Display", Georgia, serif;
  --font-sans: "Plus Jakarta Sans", "Inter", system-ui, sans-serif;

  /* sobrescreve rounded-sm / rounded-md / rounded-full-pill de propósito */
  --radius-sm: 8px;
  --radius-md: 12px;
  --radius-pill: 9999px;

  --shadow-card: 0 1px 2px rgb(30 30 30 / 0.04), 0 10px 28px -14px rgb(30 30 30 / 0.14);
}

@utility container-assad {
  max-width: 1200px;
  margin-inline: auto;
  padding-inline: 1.25rem;
  @media (min-width: 768px) { padding-inline: 2rem; }
}

@layer base {
  html { scroll-behavior: smooth; scroll-padding-top: 6rem; }
  body { @apply bg-cream font-sans text-body antialiased; }
  h1, h2 { @apply font-serif text-ink; }
  h3, h4 { @apply font-sans font-semibold text-ink; }
  :focus-visible { outline: 2px solid var(--color-gold-strong); outline-offset: 3px; }
  @media (prefers-reduced-motion: reduce) { html { scroll-behavior: auto; } }
}

@layer components {
  .btn { @apply inline-flex min-h-12 items-center justify-center gap-2 rounded-pill px-7 py-3.5 text-base font-semibold transition-colors duration-200; }
  .btn-primary { @apply bg-gold-strong text-white shadow-card hover:bg-espresso; }
  .btn-outline { @apply border border-gold-strong text-espresso hover:bg-sand; }
  .btn-outline-dark { @apply border border-white/40 text-white hover:bg-white/10; } /* sobre fundo graphite */
  .card { @apply rounded-md border border-line bg-white p-6 shadow-card md:p-8; }
  .card-hover { @apply motion-safe:transition motion-safe:duration-200 motion-safe:hover:-translate-y-0.5 hover:border-gold; }
  .badge { @apply inline-flex items-center gap-2 rounded-pill bg-sand px-3.5 py-1.5 text-sm font-semibold text-espresso; }
  .eyebrow { @apply text-xs font-semibold uppercase tracking-[0.14em] text-gold-strong; }
  .section { @apply py-16 md:py-24; }
  .media-slot { aspect-ratio: var(--ar); }
  @media (min-width: 768px) { .media-slot { aspect-ratio: var(--ar-md, var(--ar)); } }
}
```

### 1.4 Padrões de componente

- **Botão primário:** pílula, `bg-gold-strong` + texto branco, `min-h-12` (alvo de toque), hover `espresso`, foco visível.
- **Botão secundário:** contorno `gold-strong`, texto `espresso`; em fundo escuro, `btn-outline-dark`.
- **Card:** branco, borda `line`, raio 12px, `shadow-card`, hover discreto (sobe 2px e borda `gold`).
- **Ritmo das seções:** alternar `bg-cream` e `bg-sand`; CTA final e rodapé em `bg-graphite` com texto `white` / `white/80`.
- **Ícones:** SVG inline (traços estilo Lucide, `stroke-width: 1.75`) em `src/components/ui/Icon.astro`, sem biblioteca nova. Ícones decorativos em `text-gold`.

---

## 2. Mapeamento de Arquivos

### 2.1 Arquivos existentes (editar / reaproveitar)

| Arquivo | Ação | Detalhe |
|---|---|---|
| `src/layouts/Layout.astro` | **Editar** | Props de SEO (`title`, `description`, `canonicalPath`, `ogImage`, `noindex`, `jsonLd`); CSP ampliada; Consent Mode v2 + GTM; script de atribuição; `TopBar`, `Footer`, `StickyMobileCTA`, `CookieBanner`; manter o `IntersectionObserver` existente |
| `src/styles/global.css` | **Editar** | Tokens e utilitários da seção 1.3 |
| `src/components/Header.astro` | **Editar** | Navbar sticky com `backdrop-blur`; prop `variant="home" \| "lp"` (LP = só logo + CTA); manter prop `links` |
| `src/components/Footer.astro` | **Editar** | Rodapé legal global (seção 3.12) |
| `src/components/WhatsAppButton.astro` | **Renomear** (`git mv`) para `StickyMobileCTA.astro` e reescrever | Barra/botão fixo só em `< 768px` após scroll > 400px; atualizar imports |
| `src/components/Home/HomeHero.astro` | **Editar** | Hero `#inicio` |
| `src/components/Home/HomeDifferential.astro` | **Editar** | Grid de 4 diferenciais `#diferenciais` |
| `src/components/Home/HomeSpecialties.astro` | **Editar** | 5 cards `#especialidades` |
| `src/components/Home/HomeDoctors.astro` | **Editar** | Corpo clínico `#equipe` |
| `src/components/Home/HomeInfrastructure.astro` | **Editar** | Bento grid `#estrutura` |
| `src/components/Home/HomeStory.astro` | **Editar** | Vira a Jornada `#como-funciona` (leia antes: se houver texto de "história" aproveitável, relate no fim da etapa, não mantenha na página) |
| `src/components/Home/HomeBeforeAfter.astro` | **Não importar** | Fora do briefing e sensível pelas normas do CFO/CRO. Manter o arquivo intacto, sem uso, até decisão do cliente |
| `src/imagensRaio-x/*` | **Reaproveitar** | Miniaturas ilustrativas no passo "Diagnóstico sem pressa" da Jornada (ver 4.4). Não renomear a pasta |
| `src/pages/index.astro` | **Editar** | Compor as 9 seções na ordem do briefing (2.3) |
| `src/pages/politica-de-privacidade.astro` | **Editar** | Props de SEO; manter render do `.md` |
| `src/content/politica-de-privacidade.md` | **Editar** | Cobrir cookies, GTM, GA4, Meta Pixel, Google Ads, redirecionamento ao WhatsApp e direitos LGPD |
| `astro.config.mjs` | **Editar** | `site` definitivo; filtro do sitemap para excluir `/404` |
| `public/robots.txt` | **Editar** | `Allow: /` + linha `Sitemap:` com o domínio |

### 2.2 Arquivos novos

| Arquivo | Função |
|---|---|
| `src/data/clinic.ts` | Fonte única de dados do cliente (nome, WhatsApp, endereço, CEP, geo, horários, CRO, RT, GTM ID, rating, URL do Maps) com `[PREENCHER]` |
| `src/data/especialidades.ts`, `equipe.ts`, `estrutura.ts`, `reviews.ts`, `faq.ts` | Conteúdo tipado das seções (textos da seção 3) |
| `src/lib/whatsapp.ts` | `buildWhatsAppUrl(message)` com `encodeURIComponent` (UTF-8) + tabela de mensagens por rota |
| `src/lib/schema.ts` | `buildDentistSchema()` a partir de `clinic.ts`, omitindo campos ainda `[PREENCHER]` |
| `src/scripts/tracking.ts` | Delegação de cliques `[data-wa-cta]` e `[data-maps-cta]` → `dataLayer` |
| `src/components/TopBar.astro` | Faixa superior 32px `bg-graphite` |
| `src/components/WhatsAppCTA.astro` | CTA parametrizado único (label, specialty, eventName, ctaId, message, location, variant) |
| `src/components/MediaSlot.astro` | Foto/vídeo com `aspect-ratio` fixo e placeholder |
| `src/components/FAQAccordion.astro` | `<details>/<summary>` nativo |
| `src/components/ReviewsCarousel.astro` | CSS Scroll Snap + setas simples no desktop |
| `src/components/MapFacade.astro` | Fachada do mapa; iframe só ao clicar |
| `src/components/CookieBanner.astro` | LGPD + Consent Mode v2 |
| `src/components/SectionHeading.astro` | Eyebrow + H2 + subtítulo reutilizável |
| `src/components/ui/Icon.astro` | Ícones SVG inline |
| `src/components/Home/HomeReviews.astro` | Avaliações `#avaliacoes` |
| `src/components/Home/HomeFAQ.astro` | Dúvidas `#duvidas` |
| `src/components/Home/HomeContact.astro` | CTA final + mapa + endereço/horários `#contato` |
| `src/pages/404.astro` | Página de erro com logo, Home e WhatsApp |
| `public/_headers` | Headers de segurança (Netlify) |
| `public/og-assad.jpg` | 1200x630, < 300 KB (**fornecido pelo cliente**) |

### 2.3 Composição de `src/pages/index.astro` (ordem do briefing)

`HomeHero` → `HomeDifferential` → `HomeSpecialties` → `HomeDoctors` → `HomeInfrastructure` → `HomeReviews` → `HomeStory` (Jornada) → `HomeFAQ` → `HomeContact`. O `Footer` vem do `Layout`.

### 2.4 Header (home)

Links: `Especialidades` (`#especialidades`), `Equipe` (`#equipe`), `Estrutura` (`#estrutura`), `Avaliações` (`#avaliacoes`), `Dúvidas` (`#duvidas`). Botão: `WhatsAppCTA` com label "Agendar". Em `variant="lp"`: apenas logo + CTA.

---

## 3. Copy Final por Seção

> Textos prontos. Itens marcados com ⚠️ dependem de confirmação do cliente (lista na seção 7). Não alterar a redação das mensagens de WhatsApp (seção 5.3).

### 3.1 Top Bar
- Esquerda: `R. Alferes Ângelo Sampaio, 555, Curitiba · Estacionamento próprio` (escondida no mobile)
- Direita: `EPAO-PR 1842 · Responsável técnico: Dr. Rodrigo Assad, CRO-PR 20353`

### 3.2 Hero (`#inicio`)
- Badge: `4,9 ★ · 219 avaliações no Google` (valores vindos de `clinic.ts`)
- Eyebrow: `Clínica odontológica particular · Curitiba`
- **H1:** `Sua saúde bucal cuidada por especialistas que trabalham juntos`
- Subheadline: `Ortodontia, implantes, DTM, harmonização orofacial e odontopediatria em um só lugar, com estacionamento próprio e atendimento sem pressa.`
- CTA primário: `Agendar avaliação pelo WhatsApp`
- Link secundário: `Conhecer a estrutura` → `#estrutura`
- Microcopy abaixo dos botões: `Atendimento particular · Estacionamento próprio`

### 3.3 Diferenciais (`#diferenciais`)
- Eyebrow: `Por que a Assad` · **H2:** `Cuidado completo, do diagnóstico ao acompanhamento`
- 1. **Especialidades integradas** — `Ortodontia, implantes, DTM, harmonização e odontopediatria sob o mesmo teto. Os especialistas conversam entre si e planejam o seu caso juntos.`
- 2. **Estacionamento próprio** — `Chegue com tranquilidade: a clínica conta com estacionamento no local, sem precisar procurar vaga.`
- 3. **Para todas as gerações** — `Da primeira consulta da criança ao cuidado do adulto e do idoso, a família inteira pode ser atendida no mesmo lugar.`
- 4. **Diagnóstico aprofundado** — `Antes de indicar qualquer tratamento, investigamos a causa. Exame clínico, imagem e uma escuta atenta orientam cada decisão.`

### 3.4 Especialidades (`#especialidades`)
- Eyebrow: `Especialidades` · **H2:** `Um especialista para cada necessidade`
- Subtítulo: `Cada área é conduzida por um profissional dedicado, com planejamento individual e visão integrada do seu caso.`
- Botão de cada card (WhatsApp): `Agendar avaliação` · Link de cada card: `Saiba mais` (as 5 LPs já existem; `lpReady: true`)

| Card | Especialista | Texto |
|---|---|---|
| DTM e Bruxismo | Dra. Yasmin Abdulla | `Dor na face ao acordar, estalos na mandíbula ou dentes que desgastam durante o sono? Investigamos a origem do problema e indicamos o cuidado adequado ao seu caso.` |
| Implantes e Periodontia | Dr. Fábio Furquim | `Gengiva e osso saudáveis são a base para mastigar e sorrir com segurança. Planejamos periodontia e implantes de forma integrada.` |
| Ortodontia | Dr. Rodrigo Assad | `Diagnóstico funcional e planejamento individualizado para crianças e adultos, olhando além do alinhamento dos dentes.` |
| Harmonização Orofacial | Dra. Márcia Assad | `Abordagem preventiva e natural, que respeita as características e a identidade do seu rosto.` |
| Odontopediatria | Dra. Márcia Assad | `Consultas acolhedoras e preventivas, no ritmo da criança, para construir desde cedo uma boa relação com o dentista.` |

Rotas dos cards: `/dtm-bruxismo`, `/implantes-periodontia`, `/ortodontia`, `/harmonizacao-orofacial`, `/odontopediatria`.

### 3.5 Corpo Clínico (`#equipe`)
- Eyebrow: `Corpo clínico` · **H2:** `Profissionais que cuidam de você de forma integrada`
- Subtítulo: `Quatro especialistas, uma única equipe. Seu caso é discutido em conjunto sempre que necessário.`
- Cada card: foto 3:4, nome, especialidade, `CRO-PR [PREENCHER]`, mini-bio.

| Profissional | Especialidade | Mini-bio |
|---|---|---|
| Dr. Rodrigo Assad | Ortodontia | `Atende crianças e adultos com foco em diagnóstico funcional e em planos de tratamento individualizados.` |
| Dra. Yasmin Abdulla | DTM e Dor Orofacial | `Dedica-se ao diagnóstico e ao cuidado de DTM, bruxismo e dor orofacial, investigando a origem dos sintomas.` |
| Dr. Fábio Furquim | Implantes e Periodontia | `Conduz o planejamento integrado de periodontia e implantes dentários, do cuidado com a gengiva à reabilitação.` |
| Dra. Márcia Assad | Harmonização Orofacial e Odontopediatria | `Atua na harmonização orofacial preventiva e natural e no atendimento odontopediátrico acolhedor.` |

> ⚠️ Acrescentar formação/pós-graduações somente após o cliente enviar as bios aprovadas (campo opcional `bioExtra` em `equipe.ts`).

### 3.6 Estrutura (`#estrutura`)
- Eyebrow: `Nossa estrutura` · **H2:** `Um espaço pensado para o seu conforto`
- Subtítulo: `Conheça a clínica por dentro: ambientes reais, organizados para que você seja recebido com calma e atendido com atenção.`
- Legendas dos slots: `Fachada`, `Recepção`, `Consultório`, `Sala de espera`, `Estacionamento próprio`, `Tour pela clínica` (vídeo).
- Link abaixo do grid: `Quero conhecer a clínica` (WhatsApp, local `estrutura`).

### 3.7 Avaliações (`#avaliacoes`)
- Eyebrow: `Avaliações` · **H2:** `O que os pacientes dizem`
- Selo: `4,9` + 5 estrelas + `219 avaliações no Google` (valores vindos de `clinic.ts`)
- Botão externo: `Ver todas as avaliações no Google` (`rel="noopener noreferrer"`, `target="_blank"`)
- **Depoimentos:** somente avaliações reais do Google (6 a 8, a enviar pela Lumark). **Proibido inventar.** Ver 4.5.

### 3.8 Jornada (`#como-funciona`)
- Eyebrow: `Como funciona` · **H2:** `Do primeiro contato ao plano de tratamento`
- 1. **Escuta ativa** — `Começamos ouvindo você: sua queixa, seu histórico e o que você espera do tratamento.`
- 2. **Diagnóstico sem pressa** — `Exame clínico e, quando indicado, exames de imagem para entender a causa antes de qualquer indicação.`
- 3. **Plano integrado** — `Os especialistas planejam juntos e apresentam o caminho por etapas, explicado com clareza para você decidir com segurança.`
- Layout: horizontal no desktop, vertical no mobile.

### 3.9 FAQ (`#duvidas`)
- Eyebrow: `Dúvidas frequentes` · **H2:** `Respostas rápidas antes de agendar`

| Pergunta | Resposta |
|---|---|
| A clínica atende convênios? | `Nosso atendimento é particular. ⚠️ Se o seu plano oferece reembolso, nossa equipe pode orientar sobre a documentação pelo WhatsApp.` |
| Existe estacionamento? | `Sim. A clínica possui estacionamento próprio no local, para você chegar e sair com tranquilidade.` |
| Posso saber os valores antes da avaliação? | `Cada tratamento depende de um diagnóstico individual, por isso os valores só podem ser indicados com segurança após a avaliação com o especialista. Pelo WhatsApp, nossa equipe explica como funciona o atendimento e ajuda a escolher o melhor horário.` |
| Vocês atendem a família toda? | `Sim. Atendemos crianças, adultos e idosos, com especialistas para cada fase. Nossa equipe ajuda a organizar a agenda da família.` |

- Fechamento: `Ficou com outra dúvida?` + botão `Falar com a equipe` (WhatsApp, local `faq`).
- Incluir `FAQPage` JSON-LD **não é necessário** nesta fase.

### 3.10 CTA Final + Localização (`#contato`)
- Faixa `bg-graphite`:
  - **H2:** `Pronto para cuidar da sua saúde bucal com calma?`
  - Texto: `Fale com nossa equipe pelo WhatsApp e agende sua avaliação. Atendimento particular, com estacionamento próprio.`
  - Botão: `Agendar pelo WhatsApp`
- Bloco Localização:
  - Eyebrow `Localização` · **H2:** `Onde estamos`
  - Endereço: `R. Alferes Ângelo Sampaio, 555 — Água Verde — 80250-120 — Curitiba/PR`
  - Horários: `Segunda a sexta, das 8h às 18h`
  - Telefones (Fase 7): `Recepção: (41) 99912-1255` · `Comercial / WhatsApp: (41) 98752-2366`
  - Texto: `Estacionamento próprio no local.`
  - Botão do mapa (fachada): `Carregar mapa` · Link: `Abrir no Google Maps` (evento `click_google_maps`)

### 3.11 CTAs de WhatsApp (resumo de labels por posição)

| Posição | Label |
|---|---|
| Header (home) | `Agendar` |
| Hero | `Agendar avaliação pelo WhatsApp` |
| Cards de especialidade | `Agendar avaliação` |
| Estrutura | `Quero conhecer a clínica` |
| FAQ | `Falar com a equipe` |
| CTA final | `Agendar pelo WhatsApp` |
| Sticky mobile | `Agendar no WhatsApp` |
| Rodapé | `Falar no WhatsApp` |

### 3.12 Rodapé legal (todas as rotas)
- Nome: `Assad Odontologia e Saúde`
- Endereço e horários (de `clinic.ts`)
- Registro: `EPAO-PR 1842`
- Responsável Técnico: `Dr. Rodrigo Assad — CRO-PR 20353`
- Telefones: recepção `(41) 99912-1255` e comercial `(41) 98752-2366` (Fase 7)
- Links: `Política de Privacidade`, âncoras das seções, `Falar no WhatsApp`
- `© {ano} Assad Odontologia e Saúde. Todos os direitos reservados.`

### 3.13 Cookie Banner
- Texto: `Usamos cookies para entender como o site é utilizado e melhorar sua experiência. Você pode aceitar ou recusar. Saiba mais na nossa Política de Privacidade.`
- Botões: `Aceitar` · `Recusar`

### 3.14 Página 404
- **H1:** `Página não encontrada`
- Texto: `O endereço que você acessou não existe ou foi movido. Volte para a página inicial ou fale com a nossa equipe.`
- Botões: `Voltar para a Home` · `Falar no WhatsApp`

---

## 4. Estratégia de Mídia (Assets)

### 4.1 Pastas

```
src/assets/clinica/   fachada.jpg, recepcao.jpg, consultorio-1.jpg, consultorio-2.jpg,
                      sala-de-espera.jpg, estacionamento.jpg   (nomes sugeridos; jpg/jpeg/png/webp)
src/assets/equipe/    rodrigo-assad.jpg, yasmin-abdulla.jpg, fabio-furquim.jpg, marcia-assad.jpg
src/imagensRaio-x/    (já existe: raio-x.jpg, raio-x2.png, raio-x3.png)
public/videos/        tour-clinica.mp4 (a enviar)  +  tour-clinica-poster.webp
public/og-assad.jpg   1200x630, < 300 KB
```

> Observação: `src/assets/clinica/` e `src/assets/equipe/` já recebem as fotos reais (faltam fachada, estacionamento e Dr. Rodrigo). Ao chegar um arquivo novo, basta soltá-lo na pasta com o nome esperado. O código usa `import.meta.glob` e **não quebra se um arquivo estiver ausente** (o slot cai no placeholder).

### 4.2 Componente `MediaSlot.astro` (contrato)

Props: `ratio` (ex.: `"4/3"`), `ratioMd?` (ex.: `"4/5"`), `src?: ImageMetadata`, `alt: string`, `label?: string` (texto do placeholder), `priority?: boolean`, `sizes?: string`, `video?: { src: string; poster?: ImageMetadata | string }`, `class?: string`.

Regras:
- O wrapper recebe `class="media-slot"` e `style="--ar: {ratio}; --ar-md: {ratioMd}"`, **reservando o espaço antes do carregamento (CLS = 0)**.
- Com `src`: `<Image>` de `astro:assets`, `width`/`height` explícitos, `widths=[400, 800, 1200]`, `format="webp"`, `class="h-full w-full object-cover"`. `priority` → `loading="eager"` + `fetchpriority="high"`; demais → `loading="lazy"` + `decoding="async"`.
- Sem `src` e sem `video`: placeholder `bg-sand` com borda `line`, ícone de câmera `text-gold` e `label`, com `data-media-slot="empty"`.
- Com `video`: `<video controls playsinline preload="none" poster=...>`. **Sem autoplay.** O poster é a imagem carregada na renderização.
- Orçamento de peso: Hero < 180 KB; demais < 80 KB (otimizar na origem).

### 4.3 Mapa de slots

| Slot | Seção | Ratio mobile / desktop | Prioridade | Fonte | Status |
|---|---|---|---|---|---|
| Hero principal (fachada + recepção) | Hero | `4/3` / `4/5` | `eager` + `fetchpriority=high` | `clinica/fachada` (+ `recepcao` como detalhe sobreposto, `1/1`); fallback `recepcao` + `sala-de-espera` | **Fachada pendente** |
| Bento 1 (grande) | Estrutura | `4/3` / `4/3` | lazy | `clinica/consultorio-1` | Disponível |
| Bento 2 | Estrutura | `1/1` / `1/1` | lazy | `clinica/consultorio-2` | Disponível |
| Bento 3 | Estrutura | `1/1` / `1/1` | lazy | `clinica/consultorio-3` | Disponível |
| Bento 4 | Estrutura | `4/3` / `16/10` | lazy | `clinica/laboratorio` | Disponível |
| Bento 5 | Estrutura | `4/3` / `16/10` | lazy | `clinica/estacionamento` | **Foto pendente** |
| Tour em vídeo | Estrutura | `16/9` / `16/9` | lazy, `preload="none"` | `public/videos/tour-clinica.mp4` | Disponível |
| Retrato de cada doutor (x4) | Corpo clínico | `3/4` / `3/4` | lazy | `equipe/{slug}` | 3 disponíveis; **Rodrigo pendente** |
| Miniaturas de raio-x (x3) | Jornada, passo 2 | `4/3` / `4/3` | lazy | `src/imagensRaio-x/*` | Disponível (ver 4.4) |
| Fachada do mapa | Contato | `16/10` / `21/9` | lazy | Placeholder CSS (sem imagem externa) | Sem foto |
| OG image | `<head>` | `1200x630` | n/a | `public/og-assad.jpg` | **Cliente vai enviar** |

Layout do bento (`#estrutura`): mobile em coluna única; `md` em grid de 3 colunas com o Bento 1 ocupando 2 colunas e o vídeo em linha inteira (`col-span-3`). Slot sem mídia renderiza placeholder com o mesmo ratio.

Padrão de leitura em `src/data/estrutura.ts`:

```ts
const files = import.meta.glob('../assets/clinica/*.{jpg,jpeg,png,webp}', { eager: true, import: 'default' });
// resolve por nome: files['../assets/clinica/fachada.jpg'] ?? undefined  → undefined cai no placeholder
```

### 4.4 Raio-x (cuidados)
- Usar as 3 imagens apenas como ilustração do exame de imagem, `alt` genérico: `Exemplo de exame radiográfico usado na etapa de diagnóstico.`
- Sem legenda que sugira resultado, "antes e depois" ou paciente real.
- ⚠️ Confirmar com o cliente que as imagens não contêm dados identificáveis e que há autorização de uso. Se não houver, **omitir** a faixa de miniaturas.

### 4.5 Avaliações reais (estratégia de dados)
- `src/data/reviews.ts` exporta `{ author, rating, text, pending?: boolean }[]`.
- Enquanto o cliente não enviar as avaliações, manter até 3 itens com `pending: true` e texto `[DEPOIMENTO REAL PENDENTE]`. O componente **filtra `pending` quando `import.meta.env.PROD`** e, se a lista ficar vazia, mostra apenas o selo 4,9 + botão para o Google.
- Nunca preencher com texto inventado.

---

## 5. SEO e Conversão

### 5.1 Meta tags por rota

| Rota | `<title>` | `<meta name="description">` | Robots |
|---|---|---|---|
| `/` | `Assad Odontologia e Saúde | Dentista Particular em Curitiba` | `Clínica odontológica particular em Curitiba com especialistas integrados, estacionamento próprio e cuidado completo para toda a família. Agende sua avaliação.` | index, follow |
| `/politica-de-privacidade` | `Política de Privacidade | Assad Odontologia e Saúde` | `Saiba como a Assad Odontologia e Saúde trata seus dados pessoais, cookies e o redirecionamento ao WhatsApp, em conformidade com a LGPD.` | index, follow |
| `/404` | `Página não encontrada | Assad Odontologia e Saúde` | `A página que você procura não foi encontrada.` | **noindex** |

Todas as páginas: `<link rel="canonical">` absoluto (via `Astro.site`), `og:title`, `og:description`, `og:type="website"`, `og:url`, `og:locale="pt_BR"`, `og:image` (`/og-assad.jpg`, 1200x630), `og:image:alt`, `twitter:card="summary_large_image"`. `<html lang="pt-BR">` já existe.

**Landing pages** (todas `index, follow`, canonical absoluto, mesmas tags OG):

| Rota | `<title>` | `<meta name="description">` |
|---|---|---|
| `/dtm-bruxismo` | `Especialista em DTM e Bruxismo em Curitiba | Assad Odontologia` | `Dor na face ao acordar, estalos na mandíbula ou bruxismo? Agende seu diagnóstico especializado em DTM e Dor Orofacial com a Dra. Yasmin Abdulla em Curitiba.` |
| `/implantes-periodontia` | `Implantes Dentários e Periodontia em Curitiba | Assad Odontologia` | `Volte a mastigar e sorrir com segurança. Planejamento integrado de Periodontia e Implantes Dentários particulares com o Dr. Fábio Furquim em Curitiba.` |
| `/ortodontia` | `Ortodontia em Curitiba para Adultos e Crianças | Assad Odontologia` | `Ortodontia com diagnóstico funcional e precisão em Curitiba. Planejamento individualizado com o Dr. Rodrigo Assad em clínica particular com estacionamento.` |
| `/harmonizacao-orofacial` | `Harmonização Orofacial Natural em Curitiba | Assad Odontologia` | `Harmonização Orofacial consciente e toxina botulínica preventiva em Curitiba com a Dra. Márcia Assad. Naturalidade e respeito à sua identidade facial.` |
| `/odontopediatria` | `Odontopediatria em Curitiba Sem Trauma | Assad Odontologia` | `Atendimento odontopediátrico acolhedor e preventivo no ritmo da criança em Curitiba com a Dra. Márcia Assad. Estacionamento próprio no local.` |

> O título de `/ortodontia` tem 66 caracteres (limite interno de 65); aceitável. `/404` usa `noindex, nofollow`.

### 5.2 Schema.org (`Dentist`) — só na Home

Gerado por `src/lib/schema.ts`, injetado em `<script type="application/ld+json">` no `<head>`:

```ts
{
  "@context": "https://schema.org",
  "@type": "Dentist",
  "name": "Assad Odontologia e Saúde",
  "url": "https://[DOMINIO_OFICIAL]",
  "image": "https://[DOMINIO_OFICIAL]/og-assad.jpg",
  "telephone": "+55-41-98752-2366",
  "priceRange": "$$$",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "R. Alferes Ângelo Sampaio, 555",
    "addressLocality": "Curitiba",
    "addressRegion": "PR",
    "postalCode": "80250-120",
    "addressCountry": "BR"
  },
  "geo": { "@type": "GeoCoordinates", "latitude": "[LATITUDE]", "longitude": "[LONGITUDE]" },
  "aggregateRating": { "@type": "AggregateRating", "ratingValue": "4.9", "reviewCount": "219" },
  "openingHoursSpecification": [{ "@type": "OpeningHoursSpecification", "dayOfWeek": ["Monday","Tuesday","Wednesday","Thursday","Friday"], "opens": "08:00", "closes": "18:00" }],
  "amenityFeature": [{ "@type": "LocationFeatureSpecification", "name": "Estacionamento próprio", "value": true }],
  "medicalSpecialty": ["Orthodontics", "Periodontics", "Prosthodontics", "PediatricDentistry"]
}
```

- A função **omite** qualquer campo cujo valor ainda contenha `[`, para nunca publicar placeholder. Horários definidos (seg–sex, 8h–18h): manter `openingHoursSpecification`; se o cliente informar pausa de almoço, dividir em dois períodos.
- Manter `aggregateRating` igual ao perfil do Google (4,9 / 219) e atualizar quando mudar. Validar no Rich Results Test: o Google pode ignorar avaliação própria em `LocalBusiness`, o que não gera erro.

### 5.3 WhatsApp: links com mensagem pré-preenchida

Padrão: `https://wa.me/{WHATSAPP}?text={encodeURIComponent(mensagem)}`, com `target="_blank"` e `rel="noopener noreferrer"`. `{WHATSAPP}` = `5541XXXXXXXXX` vindo de `clinic.ts`. **Não anexar UTMs à mensagem** (as frases servem de gatilho para rastreadores como Tintim/CRM).

| Onde | `eventName` | `data-cta-id` | Mensagem (exata) |
|---|---|---|---|
| Home: Header / Hero / CTA final / Sticky / Rodapé | `click_whatsapp_home` | `cta-wa-home` | `Olá! Vim pelo site da Assad Odontologia e gostaria de agendar uma avaliação.` |
| Home: cards de especialidade (decidido pelo escopo; falta ok da Lumark) | evento e `data-cta-id` **da rota da especialidade** (linhas abaixo) | idem | mesma mensagem da LP correspondente. `data-cta-location="card"` e `page_path="/"` distinguem a origem no GTM |
| LP `/dtm-bruxismo` | `click_whatsapp_dtm` | `cta-wa-dtm` | `Olá! Vim pela página de DTM e Bruxismo e gostaria de agendar uma avaliação com a Dra. Yasmin.` |
| LP `/implantes-periodontia` | `click_whatsapp_implantes` | `cta-wa-implantes` | `Olá! Vim pela página de Implantes e Periodontia e gostaria de agendar um planejamento com o Dr. Fábio.` |
| LP `/ortodontia` | `click_whatsapp_ortodontia` | `cta-wa-ortodontia` | `Olá! Vim pela página de Ortodontia e gostaria de agendar uma avaliação com o Dr. Rodrigo.` |
| LP `/harmonizacao-orofacial` | `click_whatsapp_hof` | `cta-wa-hof` | `Olá! Vim pela página de Harmonização Orofacial e gostaria de agendar uma avaliação com a Dra. Márcia.` |
| LP `/odontopediatria` | `click_whatsapp_odped` | `cta-wa-odped` | `Olá! Vim pela página de Odontopediatria e gostaria de agendar a consulta preventiva do meu filho com a Dra. Márcia.` |
| Mapa (qualquer rota) | `click_google_maps` | `cta-maps-rota` | (abre o link do Google Maps) |

Atributos no `<a>`: `data-wa-cta`, `data-event`, `data-specialty`, `data-cta-id`, `data-cta-location` (`header` \| `hero` \| `card` \| `estrutura` \| `faq` \| `final` \| `sticky_mobile` \| `footer`).

### 5.4 Tracking (GTM + dataLayer)

1. **GTM:** snippet do `<head>` o mais alto possível, `<noscript>` logo após `<body>`. Renderizar **somente se** `GTM_ID` casar com `/^GTM-[A-Z0-9]{6,}$/` e não for `GTM-XXXXXXX`. Nada de GA4/Pixel/Ads hardcoded.
2. **Consent Mode v2:** antes do GTM, `window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments)}` e `gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied',wait_for_update:500})`. O `CookieBanner` chama `gtag('consent','update',...)` com `granted`/`denied` e guarda em `localStorage` (`assad_consent`); em visitas seguintes aplica a escolha salva imediatamente.
3. **Atribuição (inline, `is:inline`, em todas as páginas):** `persistAttribution()` do briefing, salvando `utm_source`, `utm_medium`, `utm_campaign`, `utm_content`, `utm_term`, `gclid`, `fbclid` em `sessionStorage['assad_attribution']` (só sobrescreve quando houver parâmetro novo).
4. **Clique (`src/scripts/tracking.ts`, importado no Layout, listener único por delegação):**

```ts
document.addEventListener('click', (e) => {
  const el = (e.target as Element).closest<HTMLElement>('[data-wa-cta],[data-maps-cta]');
  if (!el) return;
  const w = window as any; w.dataLayer = w.dataLayer || [];
  let utms = {}; try { utms = JSON.parse(sessionStorage.getItem('assad_attribution') || '{}'); } catch {}
  const isWa = el.hasAttribute('data-wa-cta');
  w.dataLayer.push({
    event: isWa ? el.dataset.event : 'click_google_maps',
    conversion_category: isWa ? 'lead_whatsapp' : 'engagement_local',
    specialty: el.dataset.specialty ?? 'home',
    cta_location: el.dataset.ctaLocation,
    cta_id: el.dataset.ctaId,
    event_id: 'wa_' + Date.now() + '_' + Math.random().toString(36).slice(2, 8),
    page_path: location.pathname,
    ...utms,
  });
});
```

Garantir **1 evento por clique** (sem listeners duplicados por componente) e `event_id` único (deduplicação com a futura CAPI).

### 5.5 CSP (atualizar a `<meta>` do `Layout.astro`)

A CSP atual bloquearia GTM, Google Maps e as tags da Lumark. Substituir por:

```
default-src 'self';
script-src 'self' 'unsafe-inline' https://www.googletagmanager.com https://connect.facebook.net https://www.googleadservices.com https://googleads.g.doubleclick.net;
style-src 'self' 'unsafe-inline';
font-src 'self' data:;
img-src 'self' data: https://www.googletagmanager.com https://*.google-analytics.com https://www.google.com https://www.facebook.com https://*.g.doubleclick.net;
connect-src 'self' https://*.googletagmanager.com https://*.google-analytics.com https://*.analytics.google.com https://www.facebook.com https://connect.facebook.net https://*.g.doubleclick.net https://www.google.com;
frame-src https://www.google.com https://www.googletagmanager.com;
media-src 'self';
```

Ao validar no Tag Assistant, se aparecer bloqueio de CSP no console, ajustar apenas o domínio bloqueado. Registrar em comentário no Layout o motivo de cada domínio liberado.

### 5.6 Headers de segurança (`public/_headers`)

```
/*
  Strict-Transport-Security: max-age=31536000; includeSubDomains
  X-Content-Type-Options: nosniff
  X-Frame-Options: SAMEORIGIN
  Referrer-Policy: strict-origin-when-cross-origin
/_astro/*
  Cache-Control: public, max-age=31536000, immutable
```

### 5.7 Performance e acessibilidade (metas)
PageSpeed Mobile ≥ 90, LCP < 2,5 s, CLS < 0,1, INP < 200 ms. Todas as `<img>` com `width`/`height`; só Hero eager; mapa em facade; sem iframe síncrono; contraste AA; `aria-label` em botões só de ícone; foco visível; FAQ por teclado; `aria-live` não necessário.

---

## 6. Checklist de Execução (5 etapas)

> ✅ **Status (6 dez/2026): Etapas 1 a 5 concluídas. NÃO reexecutar.** Os valores iniciais citados abaixo (`5541000000000`, rating 4,6/51, `#8F691F`) foram substituídos; a fonte atual de verdade é `src/data/clinic.ts` e o acompanhamento está na **seção 8** (incluindo a Fase 6). Esta seção fica como histórico.

> Cole no OpenCode, uma etapa por vez: `Execute a Etapa N de docs/PLAN.md (seção 6). Siga as regras da seção 0 e pare ao final para eu aprovar.`

### Etapa 1 — Fundações (tokens, dados, Layout, segurança)
**Tarefas**
1. `npm i @fontsource/playfair-display @fontsource/plus-jakarta-sans`; aplicar a seção 1.3 em `src/styles/global.css` (remover imports do `@fontsource/inter` e, ao final, `npm uninstall @fontsource/inter` se nada mais o usar).
2. Criar `src/data/clinic.ts` com todos os campos em `[PREENCHER]`/`5541000000000`/`GTM-XXXXXXX`, mais rating `4.6` e `51`.
3. Criar `src/lib/whatsapp.ts` (`buildWhatsAppUrl` + tabela de mensagens da 5.3).
4. Reescrever `Layout.astro`: props de SEO (5.1), CSP (5.5), Consent Mode + GTM condicional (5.4), script de atribuição, `<slot name="head" />` para JSON-LD, canonical absoluto. Manter o `IntersectionObserver`.
5. Criar `public/_headers` (5.6); ajustar `astro.config.mjs` (`site`, sitemap excluindo `/404`) e `public/robots.txt`.
6. Criar `src/scripts/tracking.ts` (5.4) e importá-lo no Layout.

**Pronto quando:** `npm run build` passa; `dist/index.html` contém title, description, canonical, OG e **não** contém GTM (ID ainda placeholder); nenhum `Lorem`.
**Commit:** `chore: tokens, fontes locais, layout seo, csp e tracking base`

### Etapa 2 — Componentes base
**Tarefas**
1. `ui/Icon.astro`, `SectionHeading.astro`, `MediaSlot.astro` (4.2), `WhatsAppCTA.astro` (5.3), `TopBar.astro`.
2. Editar `Header.astro` (sticky, `backdrop-blur`, `variant`, menu mobile com `<details>` ou botão com `aria-expanded`, sem JS pesado) e `Footer.astro` (3.12).
3. `git mv WhatsAppButton.astro StickyMobileCTA.astro` e reescrever: `< 768px`, aparece após scroll > 400px (`IntersectionObserver` em sentinela), respeita `--cookie-h`.
4. `CookieBanner.astro` (3.13): define `--cookie-h` no `<html>` ao exibir e `0` ao fechar; não bloqueia o CTA.
5. Incluir `TopBar`, `Footer`, `StickyMobileCTA` e `CookieBanner` no Layout.

**Pronto quando:** build passa; Header, Top Bar e Footer aparecem em `/` e `/politica-de-privacidade`; CRO aparece uma vez na Top Bar; o clique em qualquer `WhatsAppCTA` empurra **1** evento no `dataLayer` (testar no console).
**Commit:** `feat: componentes base (cta whatsapp, mediaslot, header, footer, cookies)`

### Etapa 3 — Home, dobras 1 a 5
**Tarefas**
1. Criar `src/data/especialidades.ts`, `equipe.ts`, `estrutura.ts` com a copy da seção 3 (`lpReady: false` em todas as LPs).
2. Editar `HomeHero`, `HomeDifferential`, `HomeSpecialties`, `HomeDoctors`, `HomeInfrastructure` conforme 3.2 a 3.6 e o mapa de slots 4.3 (Hero com `priority`; `import.meta.glob` das fotos).
3. Registrar essas 5 seções em `index.astro` (ordem 2.3) com `id` de âncora corretos e animações `.animate-on-scroll`.

**Pronto quando:** build passa; um único `<h1>`; sem overflow horizontal em 360/390/768/1440px; slots vazios mostram placeholder com ratio fixo (sem pulo de layout); cards de especialidade sem link "Saiba mais" enquanto `lpReady` for `false`.
**Commit:** `feat(home): hero, diferenciais, especialidades, equipe e estrutura`

### Etapa 4 — Home, dobras 6 a 9 + páginas auxiliares
**Tarefas**
1. `ReviewsCarousel.astro` + `HomeReviews.astro` + `src/data/reviews.ts` (3.7 e 4.5).
2. Editar `HomeStory.astro` → Jornada (3.8), com miniaturas de raio-x conforme 4.4.
3. `FAQAccordion.astro` + `HomeFAQ.astro` + `src/data/faq.ts` (3.9).
4. `MapFacade.astro` + `HomeContact.astro` (3.10): iframe só ao clicar, `loading="lazy"`, link com `data-maps-cta` e `data-cta-id="cta-maps-rota"`.
5. Finalizar `index.astro` com as 9 seções; criar `404.astro` (3.14); atualizar `politica-de-privacidade.astro` (props de SEO) e o `.md` (tópicos: dados coletados, cookies, GTM/GA4/Pixel/Google Ads, redirecionamento ao WhatsApp, direitos do titular, contato do controlador `[PREENCHER]`).

**Pronto quando:** build passa; FAQ abre/fecha pelo teclado; nenhum iframe do Google no HTML inicial; `dist/404.html` tem `noindex`; avaliações `pending` não aparecem no build de produção.
**Commit:** `feat(home): avaliacoes, jornada, faq, contato, 404 e privacidade`

### Etapa 5 — SEO, Schema, QA e performance
**Tarefas**
1. `src/lib/schema.ts` (5.2) e injeção do JSON-LD apenas na Home.
2. Conferir meta tags/OG por rota (5.1) e `og:image` (se `public/og-assad.jpg` ainda não existir, registrar como pendência, sem inventar imagem).
3. Auditoria automática:
   - `grep -rniE "lorem|gratuit|grátis|promoç|desconto|orçamento" src dist` → deve retornar vazio.
   - `grep -rn "\[PREENCHER\]\|\[ENDERECO\|\[CEP\]\|GTM-XXXXXXX\|5541000000000" dist` → listar o que resta (esperado até o cliente enviar os dados) e gerar relatório.
   - `grep -r 'data-media-slot="empty"' dist` → listar slots ainda sem mídia.
   - Contar `<h1>` por página (exatamente 1) e confirmar `alt` em todas as `<img>`.
4. Revisar contraste (texto branco só sobre `gold-strong`/`espresso`/`graphite`), `width`/`height` em imagens, fontes só `latin` e pesos usados.
5. Gerar `docs/QA.md` espelhando o checklist da seção 9 do briefing (Performance, Responsividade, WhatsApp, GTM, SEO/Schema, DNS/SSL, Conformidade) com o status de cada item e o que depende do cliente.

**Pronto quando:** build passa; relatório da auditoria entregue; `docs/QA.md` criado; nenhuma violação de termos proibidos.
**Commit:** `feat: schema dentist, auditoria seo e checklist de qa`

---

## 7. Pendências do cliente (bloqueiam o go-live, não o desenvolvimento)

| Insumo | Onde entra |
|---|---|
| ✅ Número oficial do WhatsApp: **(41) 98752-2366** (`5541987522366`) | `clinic.ts` (aplicado) |
| ✅ Nota do Google: **4,9 com 219 avaliações** (cliente, 6 dez; aplicado na Fase 6; o card do perfil chegou a mostrar 215, reconferir antes do go-live) | `clinic.ts` (aplicado) |
| ✅ Horários: seg a sex, 8h às 18h (reconfirmado pelo cliente em 10 dez) | `clinic.ts` (aplicado) |
| ID do container GTM (`GTM-XXXXXXX`) | `clinic.ts` |
| ✅ Endereço, CEP e link oficial do Maps: **R. Alferes Ângelo Sampaio, 555 — Água Verde, Curitiba/PR, 80250-120** e `maps.app.goo.gl/SHAexg1CNjy3QAmQA`, com coordenadas `-25.4484541, -49.2803211` (recebido em 11 dez) | `clinic.ts`, Top Bar, Contato, Rodapé, Schema, Política |
| ✅ Recebidos em 10 dez: `EPAO-PR 1842`; RT Dr. Rodrigo Assad `CRO-PR 20353`; CROs: Rodrigo `20353`, Yasmin `35245`, Fábio `21087`, Márcia `13032` (aplicar na Fase 7: T7.1 e T7.2) | Top Bar, Rodapé, cards de equipe, LPs |
| ✅ Telefones: recepção `(41) 99912-1255`, comercial `(41) 98752-2366` (aplicar na T7.3) | Contato, Rodapé, LPs |
| ✅ E-mail `odontologia.assad@gmail.com` e CNPJ `11.205.456/0001-04` (recebidos em 11 dez; aplicados na Fase 8) | `clinic.ts`, Rodapé, Contato, Política |
| ✅ Fotos ilustrativas (banners das LPs) confirmadas como ilustrativas pelo cliente | Hero das LPs (T7.5) |
| Fotos dos 4 doutores (3:4), fotos dos consultórios, vídeo do tour, OG image 1200x630, logo SVG | `src/assets`, `public` |
| 3 a 4 avaliações reais do Google para a Home (Kalil copia do perfil; T7.4) | `reviews.ts` |
| Domínio oficial e DNS/hospedagem | `astro.config.mjs`, canonical, Schema, sitemap |
| ⚠️ Confirmar: atendimento por convênio/reembolso (FAQ) | `faq.ts` |
| ⚠️ Confirmar: mensagem de WhatsApp dos cards da Home (5.3) com a Lumark/Tintim | `especialidades.ts` |
| ⚠️ Confirmar: uso dos raio-x (sem dados identificáveis, com autorização) e destino do `HomeBeforeAfter` | Jornada |
| Bios aprovadas dos doutores (formação) | `equipe.ts` (`bioExtra`) |

---

## 8. Execução pós-escopo (dez/2026)

> Origem: `docs/escopo-lucas.md` (revisão de 6 dez/2026 contra o Briefing v1.0). Esta seção substitui a antiga divisão “Home neste plano / LPs em outro plano”. Regra: avançar em ordem, rodar `npm run build` ao fim de cada fase e não publicar enquanto a Fase 0 estiver aberta.

### Fase 0 — Insumos e decisões (bloqueia go-live, não o código)

- [x] **T0.1** Dados oficiais em `src/data/clinic.ts`: WhatsApp ✅ `5541987522366`; endereço ✅ `R. Alferes Ângelo Sampaio, 555 — Água Verde` e CEP ✅ `80250-120`; link oficial do Maps ✅ + coordenadas ✅ `-25.4484541, -49.2803211`; horários ✅ seg–sex 8h–18h; rating ✅ `4,9 / 219`; EPAO, RT e CROs ✅; `googleReviewsUrl` ✅ (T8.9). Resta o GTM ID.
- [x] **T0.3** Receber mídias: fotos dos 4 doutores ✅ e 3–4 avaliações reais ✅ (T7.4). Restam fachada e estacionamento.
- [x] **T0.4** Aprovar a copy das 5 LPs (aprovada pelo cliente em 11 dez).
- [ ] **T0.2** Confirmar com Lumark/Tintim a matriz das mensagens dos cards da Home (mensagem por rota + evento/`cta-id` por rota). Já implementado conforme o escopo; falta só o ok da Lumark.
- [ ] **T0.3** Receber mídias: fachada, estacionamento, foto do Dr. Rodrigo (confirmar) e 3–4 avaliações reais do Google (T7.4). (`public/og-assad.jpg` já foi criada.)
- [ ] **T0.4** Aprovar a copy das 5 LPs (estrutura na seção 08 do briefing; texto final validado pela Lumark).

### Fase 1 — Correções globais e Home

- [x] **T1.1** `src/pages/index.astro`: título alterado para `Assad Odontologia e Saúde | Dentista Particular em Curitiba` e 9 seções reordenadas.
- [x] **T1.2** `HomeFAQ` ajustado para `bg-sand` para manter o ritmo cream/sand após a reordenação.
- [x] **T1.3** `src/data/equipe.ts`: fotos movidas de `src/assets/doutores/` para `src/assets/equipe/` com os slugs esperados; fontes comprimidas para ~100 KB. Dr. Rodrigo segue pendente.
- [x] **T1.4** `src/data/estrutura.ts`: recepção/sala de espera removidas da Estrutura; incluídos `consultorio-3` e `laboratorio`; `estacionamento` fica como placeholder até a foto chegar.
- [x] **T1.5** `HomeHero`: usa `fachada` quando existir; fallback `recepcao` + `sala-de-espera` sem repetir a Estrutura.
- [x] **T1.6** Cards de especialidade: mensagens, eventos e `data-cta-id` alinhados à matriz por rota (`dtm`, `implantes`, `ortodontia`, `hof`, `odped`). O link “Saiba mais” foi habilitado na Fase 2.
- [ ] **T1.7** `HomeReviews` + `reviews.ts`: inserir 6–8 avaliações reais e habilitar o link do Google.
- [x] **T1.8** `HomeContact` + `MapFacade`: endereço preenchido e `mapsUrl`/`mapsEmbedUrl` gerados a partir dele; link oficial e coordenadas aplicados na T8.9.
- [ ] **T1.9** Preencher dados legais no `TopBar`, `Footer`, `HomeContact` e `Schema`.
- [x] **T1.10** `public/og-assad.jpg` criado em 1200x630 (56 KB) via `npm run og`; `og:image`, dimensões e `twitter:image` validados no build.
- [x] **T1.11** Validado no build: 1 único `<h1>`, ordem das âncoras correta e título correto.
- [x] **T1.12** `npm run build` passou após as alterações da Fase 1.

### Fase 2 — Infraestrutura das LPs + 404

- [x] **T2.1** `src/data/lps.ts` criado com conteúdo tipado das 5 rotas (SEO, hero, sintomas, método, prova social, FAQ e CTA).
- [x] **T2.2** `src/layouts/LpLayout.astro` criado com `headerVariant="lp"`, SEO/canonical e contexto de CTA.
- [x] **T2.3** Componentes criados em `src/components/lp/`: `LpHero`, `LpSymptoms`, `LpMethod`, `LpSpecialist`, `LpProof` e `LpFaq`.
- [x] **T2.4** `Layout`, `Header`, `Footer`, `StickyMobileCTA` e `HomeContact` parametrizados com `CtaContext`.
- [x] **T2.5** `src/pages/404.astro` criado com `noindex`.
- [x] **T2.6** As 5 páginas de LP criadas em `src/pages/` consumindo `LpLayout`.
- [x] **T2.7** `lpReady: true` aplicado; os 5 cards da Home exibem “Saiba mais” apontando para a LP.
- [x] **T2.8** `npm run build` passou: **8 páginas** geradas (Home, 5 LPs, privacidade e 404).
- [x] **T2.9** Testes de build: 1 `<h1>` por rota, canonical e robots corretos, sitemap sem `/404`, header das LPs sem menu, 8 CTAs por LP com a mensagem da rota e cards da Home linkando para as 5 LPs.

### Fase 3 — Sprint 1

- [x] **T3.1** `/dtm-bruxismo` criada e compilando.
- [x] **T3.2** `/implantes-periodontia` criada e compilando.
- [ ] **T3.3** QA Sprint 1 completo. Número oficial já configurado (`5541987522366`); falta testar o deep-link em iOS/Android/desktop e validar o GTM real no Tag Assistant.

### Fase 4 — Sprint 2 e 3

- [x] **T4.1** `/ortodontia` criada e compilando (copy draft; foto do Dr. Rodrigo pendente).
- [x] **T4.2** `/harmonizacao-orofacial` criada e compilando.
- [x] **T4.3** `/odontopediatria` criada e compilando.
- [ ] **T4.4** QA final das três rotas (depende de copy aprovada pela Lumark e dados oficiais).

### Fase 5 — Privacidade, tracking e QA final

- [x] **T5.1** `politica-de-privacidade.astro` atualizada (title/description/canonical) e `.md` reescrito com controlador, dados coletados, finalidades, bases legais, cookies, GTM, GA4, Google Ads, Meta Pixel, Consent Mode v2, redirecionamento ao WhatsApp, compartilhamento, retenção, direitos, segurança e contato.
- [ ] **T5.2** Validar GTM + Consent Mode v2 + CSP quando o ID real chegar. Código e CSP revisados; GTM permanece desativado enquanto o ID for `GTM-XXXXXXX`.
- [x] **T5.3** Schema `Dentist`, sitemap sem `/404`, `robots.txt`, `_headers` e canonical validados no build. Canonical das LPs e da privacidade alinhado ao sitemap com barra final.
- [x] **T5.4** PageSpeed/LCP/CLS/INP medidos no Lighthouse local (Home mobile 94–98, LPs 99, desktop 95; LCP 1,7 s, CLS ≤ 0,032) e revisão de contraste, foco, FAQ por teclado e `alt` concluída. Repetir a medição no host real antes do go-live.
- [x] **T5.5** Auditorias executadas: termos proibidos, placeholders, `<h1>`, slots vazios e links das LPs.
- [x] **T5.6** `docs/QA.md` criado com o checklist da seção 09 do briefing.
- [ ] **T5.7** Go-live: domínio, DNS/SSL, dados legais publicados e WhatsApp testado em iOS, Android e desktop.
- [x] **T5.8** Acessibilidade: `--color-gold-strong` escurecido para 4,5:1+ sobre cream/sand, `text-body/80` trocado por `text-body`, FAQ em `<details>/<summary>` navegável por teclado e ícones com `aria-hidden`.
- [x] **T5.9** QA automatizado em Chromium 156 + axe-core 4.14: 22 combinações de rota × viewport sem overflow, 0 violações WCAG A/AA, alvos de toque ≥ 24 px, `inert` no CTA fixo oculto, skip link funcional e 0 links/âncoras quebrados.

### Fase 6 — Dados novos do cliente (6 dez/2026)

> Origem: mensagem do cliente no WhatsApp. Executar após a Fase 5 e **parar para aprovação** ao final.

- [x] **T6.1** Nota do Google: `rating: 4.9` e `reviewCount: 219` em `src/data/clinic.ts` como **fonte única**. Hero, `HomeReviews`, `Lp*` e `schema.ts` leem de lá; nenhum resíduo de `4,6`/`51` em `src/` ou `dist/`.
- [x] **T6.2** Horários: `hours` em `clinic.ts` = `Segunda a sexta, das 8h às 18h`. Exibido em `HomeContact` e `Footer`, e `openingHoursSpecification` (Monday–Friday, 08:00–18:00) gerado em `schema.ts`.
- [x] **T6.3** Endereço e CEP atualizados para `R. Alferes Ângelo Sampaio, 555 — Água Verde` e `80250-120` em `clinic.ts` (propagado para TopBar, Contato, Rodapé e Schema) e na `politica-de-privacidade.md`. Coordenadas preenchidas depois, na T8.9.
- [x] **T6.4** Maps: `mapsUrl`/`mapsEmbedUrl` atualizados para o número `555` e CEP `80250-120`; o link oficial do perfil e a `googleReviewsUrl` chegaram em 11 dez e foram aplicados na **T8.9**.
- [x] **T6.5** Removido o aviso “Os resultados variam de acordo com cada paciente…” do `Footer`, mantendo o restante do rodapé legal.
- [x] **T6.6** `npm run build` passou (8 páginas), auditorias repetidas e `docs/QA.md` atualizado.

**Pronto quando:** build passa; nenhum `4,6`/`51` relacionado à nota no `dist`; JSON-LD com `4.9`/`219` e horários; Contato e Rodapé exibem o horário; nenhum aviso de “resultados variam” no rodapé.
**Commit:** `chore: nota 4,9/219, horarios e ajustes de rodape`

### Fase 7 — Ajustes do briefing de 10 dez/2026 (versão final)

> Origem: mensagem do cliente (10 dez), 5 banners e uma nova foto de médico. Executar depois da Fase 6 (a T6.4, link oficial do Maps, segue aberta e não bloqueia esta fase). Uma tarefa por vez, `npm run build` ao final de cada uma, e **parar para aprovação** ao fim da fase. Regras da seção 0 continuam valendo.

**Dados novos (fonte: cliente)**

| Item | Valor |
|---|---|
| Registro da clínica (barra superior) | `EPAO-PR 1842` |
| Responsável técnico | Dr. Rodrigo Assad, `CRO-PR 20353` |
| Dr. Rodrigo Assad (Ortodontia) | `CRO-PR 20353` |
| Dra. Yasmin Abdulla (DTM e Dor Orofacial) | `CRO-PR 35245` |
| Dr. Fábio Furquim (Implantes) | `CRO-PR 21087` |
| Dra. Márcia Assad (Harmonização Orofacial e Odontopediatria) | `CRO-PR 13032` |
| Telefone comercial (WhatsApp dos botões) | `(41) 98752-2366` → `5541987522366` |
| Telefone da recepção | `(41) 99912-1255` → `5541999121255` |
| Endereço / horário (reconfirmados) | `R. Alferes Ângelo Sampaio, 555 — Água Verde — 80250-120 — Curitiba/PR` · seg a sex, 8h às 18h |

- [x] **T7.1 Registro e responsável técnico.** Em `clinic.ts`: `epao: "EPAO-PR 1842"` e `rt: { name: "Dr. Rodrigo Assad", cro: "CRO-PR 20353" }`. TopBar: `EPAO-PR 1842 · Responsável técnico: Dr. Rodrigo Assad, CRO-PR 20353` (no mobile, esconder o endereço resumido para não quebrar linha). Rodapé legal com os mesmos dados. Remover todo `CRO-PR CL-[PREENCHER]`, `[NOME COMPLETO]` e `[NÚMERO]`.
- [x] **T7.2 CRO dos 4 especialistas.** Campo `cro` em `equipe.ts` com os números da tabela. Exibir como `CRO-PR 20353` nos cards da Home, nas seções de especialista de cada LP e onde mais houver `CRO-PR [PREENCHER]` (a Dra. Márcia aparece nas LPs de Harmonização e Odontopediatria). Conferir com `grep -rn "\[PREENCHER\]" src dist`: só devem sobrar CNPJ, e-mail e encarregado de dados.
- [x] **T7.3 Telefones escritos no site.** Em `clinic.ts`, `phones.comercial` e `phones.recepcao` (texto de exibição + dígitos). Exibir por extenso em `HomeContact` ("Onde estamos"), no `Footer` e na seção de contato das LPs, no formato `Recepção: (41) 99912-1255` e `Comercial / WhatsApp: (41) 98752-2366`, com `href="tel:+55…"`. Os botões de WhatsApp continuam **somente** no número comercial. Não alterar mensagens, `data-cta-id` nem eventos. ⚠️ Confirmar com o cliente se a recepção também atende por WhatsApp e qual número está no perfil do Google (o `telephone` do Schema deve ser o mesmo do perfil; padrão provisório: comercial).
- [x] **T7.4 Avaliações reais (3 a 4).** O Kalil cola os textos copiados do Google Meu Negócio; o agente os insere em `reviews.ts` **sem editar o texto** (autor como aparece no Google, nota, `pending: false`). Preferir avaliações sobre atendimento, acolhimento e estrutura; evitar as que prometem resultado ou citam preço. Pedir ok da clínica antes do go-live. Com 3 ou mais avaliações, manter o título "O que os pacientes dizem". Com menos, trocar para "Nota dos pacientes no Google". Manter o selo 4,9 · 219 e o botão "Ver todas as avaliações no Google" (`googleReviewsUrl`, `rel="noopener noreferrer"`).
- [x] **T7.5 Banners no Hero das 5 LPs.** Copiar `Banners.zip` (1200×515, proporção ≈21:9) para `src/assets/lps/` com estes nomes e alts:

| Arquivo original | Novo nome | LP | `alt` |
|---|---|---|---|
| `1.jpg` | `dtm-bruxismo.jpg` | `/dtm-bruxismo` | `Mulher com a mão no rosto, sentindo desconforto na região da mandíbula` |
| `3.jpg` | `implantes-periodontia.jpg` | `/implantes-periodontia` | `Homem de meia-idade sorrindo em ambiente claro` |
| `5.jpg` | `ortodontia.jpg` | `/ortodontia` | `Sorriso de mulher em ambiente claro` |
| `4.jpg` | `harmonizacao-orofacial.jpg` | `/harmonizacao-orofacial` | `Mulher com expressão serena e a mão no rosto` |
| `2.jpg` | `odontopediatria.jpg` | `/odontopediatria` | `Criança sorrindo em ambiente claro e acolhedor` |

  - Ler o componente de hero das LPs, **relatar a estrutura atual** e só então trocar a imagem pelo banner via `MediaSlot` (`ratio="4/3"`, `ratioMd="21/9"`, `priority`, `object-cover`, `object-position: 50% 40%`; todos os rostos estão centralizados).
  - Mobile: texto e CTA primeiro, banner abaixo, para manter o botão de WhatsApp na primeira dobra. Desktop: se o hero atual for em duas colunas, o banner vira uma faixa larga abaixo do bloco de texto.
  - Nada de texto sobre a imagem. Sem rostos cortados em 360, 390, 768 e 1440 px.
  - Peso final do Hero < 180 KB (o `<Image>` do Astro converte para WebP).
  - Cada LP usa só o seu banner; Home e cards ficam como estão.
  - As fotos são ilustrativas e o cliente já aprovou o uso. Legenda "Imagem ilustrativa" sob o banner: opcional.
- [ ] **T7.6 Nova foto de médico e imagens do drive.** _(parte 1 concluída; demais itens **pendentes**: cliente ainda não enviou o drive nem fotos de fachada/estacionamento)_
  1. ✅ O cliente enviou uma foto de médico em 10 dez. Antes de ligar, rodar `grep -r 'data-media-slot="empty"' dist` e confirmar **qual** especialista está sem foto (os docs apontavam o Dr. Rodrigo). Salvar em `src/assets/equipe/<slug>.jpg` (ratio 3:4) e conferir que o placeholder some na Home e na LP do especialista. **Feito:** a foto nova é do **Dr. Fábio Furquim** e está em `fabio-furquim.jpeg`; os 4 especialistas têm foto.
  2. ⏳ O Kalil baixa o drive do cliente para uma pasta local. O agente **não acessa o drive**; deve inventariar a pasta (nome, dimensões, peso, proporção) em `docs/MIDIA.md`, sugerir o slot de cada imagem (fachada, estacionamento, consultórios, tour) e **parar para aprovação** antes de copiar para `src/assets/`. **Pendente:** drive não enviado; fachada e estacionamento ainda inexistentes.
  3. ⏳ Após a aprovação, ligar os slots e, se chegar a fachada, rodar `npm run og`.
- [x] **T7.7 QA da fase.** `npm run build`; `grep -rniE "lorem|gratuit|grátis|promoç|desconto|orçamento" src dist` vazio; `grep -rn "\[PREENCHER\]" dist` listando só CNPJ, e-mail/DPO e coordenadas; `grep -r 'data-media-slot="empty"' dist` listando o que ainda falta; sem overflow em 360/390/768/1440; 1 evento de WhatsApp por clique; atualizar `docs/QA.md`. _(executado em 10 dez: só resta o slot "Estacionamento próprio"; overflow contido por `overflow-x: clip`, revalidar no navegador antes do go-live)_

**Pronto quando:** barra superior e rodapé com EPAO-PR 1842 e RT; 4 CROs nos cards e LPs; telefones escritos com `tel:`; 3 a 4 avaliações reais (ou título ajustado); 5 LPs com seu banner; foto nova no ar; `docs/MIDIA.md` entregue.
**Commit:** `feat: epao/rt, cros, telefones, avaliacoes reais e banners das lps`

**Ainda pendente com o cliente:** GTM ID; DNS/ponteiro do domínio; fachada e estacionamento. _(Resolvidos em 11 dez: link do Maps e coordenadas — ver T8.9; telefones confirmados; copy das 5 LPs aprovada.)_

### Fase 8 — Dados legais e Política de Privacidade (11 dez/2026)

> Origem: mensagem do cliente (11 dez) com e-mail e CNPJ. Executar depois da Fase 7. Uma tarefa por vez e `npm run build` ao final.

**Dados novos (fonte: cliente)**

| Item | Valor |
|---|---|
| E-mail da clínica | `odontologia.assad@gmail.com` |
| CNPJ | `11.205.456/0001-04` |

- [x] **T8.1 Fonte única.** `src/data/clinic.ts`: `email: "odontologia.assad@gmail.com"` e `cnpj: "11.205.456/0001-04"`; `[PREENCHER]` de e-mail removido.
- [x] **T8.2 Rodapé.** E-mail clicável (`mailto:`) na coluna Contato (ícone `mail` novo em `ui/Icon.astro`) e linha `CNPJ …` no bloco legal, abaixo do copyright.
- [x] **T8.3 Contato.** E-mail clicável em “Onde estamos” (`HomeContact`), abaixo dos telefones, com `break-all` para não gerar overflow.
- [x] **T8.4 Política de Privacidade (conteúdo).** `politica-de-privacidade.md`: data para 11 dez/2026; CNPJ na tabela do controlador; canal de privacidade e Encarregado (DPO) com o e-mail da clínica; contato final com e-mail e CNPJ; texto do GTM sem detalhe interno de implementação.
- [x] **T8.5 Política de Privacidade (página e estilo).** Link “Voltar para o início” no topo; `.privacy-policy` migrada para os tokens do tema (`body`, `ink`, `line`, `sand`, `gold`) com títulos responsivos, `h3` (subseções 5.1–5.4) com espaçamento, links sublinhados e tabelas com cabeçalho `sand`.
- [x] **T8.6 QA da fase.** `npm run build` (8 páginas); `grep -rhoI '\[[A-ZÇÃÁÊ ]\+\]' dist` vazio; e-mail e CNPJ presentes em todas as rotas; nenhum termo proibido. axe-core 4.14: 8 rotas × 390/1440 px com 0 violações WCAG A/AA; sem overflow em 360/390/768/1440. O carrossel de avaliações (`#reviews-track`) recebeu `tabindex="0"` e `role="region"` com nome acessível.
- [x] **T8.7 Otimização do retrato do Dr. Fábio.** O arquivo original (3744×5616, 1412 KB) foi reduzido para 1200×1800 / 121 KB; o derivado WebP de 1200 px caiu de **713 KB para 68 KB**, alinhando o card às demais fotos da equipe.
- [x] **T8.8 Embed provisório do mapa.** `mapsEmbedUrl` passou a usar `https://www.google.com/maps?q=…&z=17&hl=pt-BR&output=embed`, que centraliza o endereço com marcador (o embed anterior exibia só o bairro, com o pino cortado). A CSP já permite `frame-src https://www.google.com`.
- [x] **T8.9 Link oficial do Maps + coordenadas.** O cliente enviou o link de compartilhamento `https://maps.app.goo.gl/SHAexg1CNjy3QAmQA` (11 dez). O redirecionamento foi resolvido e revelou o place ID `0x94dce5ac2dfeb27b:0xec00ec9fc0bcbbd7` e as coordenadas **-25.4484541, -49.2803211**. `mapsUrl` e `googleReviewsUrl` passaram a usar o link oficial; `geo` foi preenchido em `clinic.ts` e agora aparece no JSON-LD. O embed passou a usar o endereço + nome do perfil com `iwloc=near`, que mostra o rótulo “Assad Odontologia e Saúde” sobre o pino sem cartão de informações cobrindo o mapa.
- [x] **T8.10 Confirmações do cliente (11 dez).** Telefones aprovados (schema mantém o comercial `(41) 98752-2366`); copy das 5 LPs aprovada até o momento; domínio confirmado como `assadodontologia.com.br`, com o ponteiro/DNS ainda a cargo da Lumark. Botões “Ver todas as avaliações no Google” voltaram a renderizar na Home e nas 5 LPs.

### Pendências para a versão final (11 dez/2026)

| Item | Situação | Quem resolve | Impacto |
|---|---|---|---|
| Container GTM | `GTM-XXXXXXX` | Lumark/cliente | Tracking e Tag Assistant desativados |
| DNS/ponteiro do domínio | `assadodontologia.com.br` confirmado, ainda não apontado | Lumark | Canonical, sitemap, robots e OG só respondem no domínio final |
| Fachada e estacionamento | não enviadas | Cliente | Hero segue com recepção; slot do estacionamento vazio |
| 4 avaliações do Google | reais, sem edição | Cliente/Lumark | Uma cita “Dra. Alessandra, endocrinopediatra”; confirmar se pode ficar |
| Contagem de avaliações | 219 no site; conferir no perfil antes do go-live | Cliente | Hero, Home e Schema usam o mesmo número |
| Bios com formação (`bioExtra`) | opcional | Cliente | Não bloqueia |

**Pronto quando:** nenhum `[PREENCHER]` no `dist`, e-mail/CNPJ publicados e Política legível nos tokens do site.
**Commit:** `feat: cnpj, email e revisao da politica de privacidade`

**Observação:** o DPO está publicado como canal de e-mail (sem nome de pessoa). Se o cliente indicar formalmente um encarregado, basta trocar a linha na tabela da seção 1.

### Decisões pendentes

1. Mensagem dos cards da Home: implementadas as mensagens por rota da matriz + eventos `click_whatsapp_*` da rota. Confirmar com a Lumark/Tintim.
2. ~~Copy das LPs: rascunho redigido a partir do briefing e já compilando; falta aprovação da Lumark antes do go-live.~~ → **aprovada pelo cliente em 11 dez** (até o momento).
3. Fotos: `src/assets/equipe/` padronizado (já feito). Antes da Fase 7 faltavam `rodrigo-assad`, a fachada e a foto do estacionamento; o cliente enviou mais uma foto de médico em 10 dez (confirmar qual) e um drive com imagens (T7.6).
4. ~~Endereço em faixa `542-618`~~ → **resolvido**: `R. Alferes Ângelo Sampaio, 555 — Água Verde, Curitiba/PR — 80250-120` (confirmado pelo cliente em 10 dez).
5. ~~Manter o aviso “Os resultados variam…” no rodapé~~ → **decidido: remover** (o briefing não o exige). Ver T6.5.
6. A mini-galeria das LPs usa recepção, consultório e laboratório (fotos reais disponíveis); trocar por fachada/estacionamento/recepção quando as fotos pendentes chegarem.
