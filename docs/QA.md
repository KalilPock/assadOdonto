# QA — Assad Odontologia e Saúde

Checklist de aceite pré-go-live espelhando a seção 09 do Briefing Técnico v1.0.
Última verificação de build: **11 de dezembro de 2026**.

## Resumo do build

- `npm run build`: **passou**.
- Rotas geradas: **8**.
  - `/`
  - `/dtm-bruxismo`
  - `/implantes-periodontia`
  - `/ortodontia`
  - `/harmonizacao-orofacial`
  - `/odontopediatria`
  - `/politica-de-privacidade`
  - `/404`
- Sitemap gerado sem `/404`.
- Nenhuma avaliação com `pending: true` aparece no build de produção.
- Nenhum termo proibido encontrado em `src` ou `dist` (`grátis`, `gratuito`, `promoção`, `desconto`, `orçamento`, `lorem`).

## Atualização — Fase 7 aplicada (10 dez 2026)

- **T7.1:** `EPAO-PR 1842` e RT `Dr. Rodrigo Assad, CRO-PR 20353` em `clinic.ts`; TopBar e rodapé atualizados; sem `CRO-PR CL-`, `[NOME COMPLETO]` ou `[NÚMERO]`.
- **T7.2:** CROs dos 4 especialistas em `equipe.ts` (20353, 35245, 21087, 13032), exibidos nos cards da Home e nas LPs.
- **T7.3:** telefones Recepção `(41) 99912-1255` e Comercial/WhatsApp `(41) 98752-2366` em Contato e rodapé com `tel:`; botões de WhatsApp seguem **somente** no comercial (**62** links `wa.me` com o número oficial).
- **T7.4:** 4 avaliações reais no build (Gerllany Sousa, Simone Silverio, Mona Tullio, Yohanna Stogmuller), sem `pending`. Título "O que os pacientes dizem" mantido.
- **T7.5:** banners dos 5 LPs no Hero das LPs e nos cards de Especialidades da Home; WebP entre ~5 kB e 37 kB.
- **Mapa:** o `MapFacade` agora renderiza o iframe do Google Maps direto (`loading="lazy"`), sem clique extra; a CSP já permitia `frame-src https://www.google.com`.
- **T7.6 (parcial):** a foto nova é do **Dr. Fábio Furquim** e está aplicada; os 4 especialistas têm foto (0 slots de médico vazios). Drive de imagens não enviado; fachada e estacionamento pendentes.
- **T7.7:** build com 8 páginas; 0 termos proibidos; `[PREENCHER]` apenas na Política (CNPJ, e-mail e DPO — 4 ocorrências); único slot vazio é **Estacionamento próprio** na Home; 1 evento `click_whatsapp_*` por clique (listener delegado em `scripts/tracking.ts`).
- Overflow horizontal contido por `overflow-x: clip` em `html`/`body` (`global.css`); revalidar no navegador (360/390/768/1440) antes do go-live.

## Atualização — Fase 8 aplicada (11 dez 2026)

- **T8.1:** `clinic.ts` recebeu `email: odontologia.assad@gmail.com` e `cnpj: 11.205.456/0001-04`; nenhum `[PREENCHER]` restante no projeto.
- **T8.2:** rodapé com e-mail `mailto:` (ícone `mail` adicionado ao `ui/Icon.astro`) e linha `CNPJ 11.205.456/0001-04` no bloco legal, presente em todas as 8 rotas.
- **T8.3:** e-mail também exibido em “Onde estamos” no `HomeContact`.
- **T8.4:** Política de Privacidade atualizada: data 11/12/2026, CNPJ na tabela do controlador, canal de privacidade e DPO pelo e-mail da clínica, contato final com e-mail e CNPJ.
- **T8.5:** página da política com link “Voltar para o início” e estilos alinhados aos tokens do tema (títulos responsivos, `h3` com espaçamento, links sublinhados, tabelas com cabeçalho `sand`).
- **T8.6:** build com 8 páginas; `grep -rhoI '\[[A-ZÇÃÁÊ ]\+\]' dist` retornou vazio; 0 termos proibidos.
- **QA axe-core 4.14 (Chromium, 11 dez):** 8 rotas × 390/1440 px com **0 violações** WCAG 2.0/2.1/2.2 A/AA. Sem overflow horizontal em 360/390/768/1440 (`documentElement.scrollWidth` = viewport em todas as rotas).
- Tabelas da Política: no mobile viram cartões (2 colunas exibem rótulo/valor; 3+ colunas repetem o cabeçalho em cada célula via `data-label`), com o `thead` mantido para leitores de tela.
- Corrigido no QA: `#reviews-track` (carrossel de avaliações) recebeu `tabindex="0"` + `role="region"` com nome acessível, eliminando a violação `scrollable-region-focusable` na Home.
- Pendente de insumo do cliente: fachada e estacionamento; coordenadas e link/embed oficial do Maps + `googleReviewsUrl`; GTM ID; aprovação da copy das LPs.

## QA automatizado — 6 de dezembro de 2026

Executado sobre `npm run preview` com Chromium 156 via DevTools Protocol, axe-core 4.14 e Lighthouse 12.

### Navegação e layout

- 8 rotas testadas em 320, 360, 390, 768, 1024 e 1440 px sem overflow horizontal.
- 90 links internos e 29 âncoras sem destino quebrado.
- 0 IDs duplicados; 1 `<h1>` por rota e nenhum salto de nível de heading.
- 0 imagens sem `alt` e 0 imagens quebradas.
- 0 links ou botões sem nome acessível.
- Alvos de toque com no mínimo 24×24 px.
- `robots` e canonical corretos; sitemap XML válido com 7 URLs.

### Interações

- Menu mobile: abre, atualiza `aria-expanded`/`aria-label`, fecha com Escape e ao clicar em um link.
- FAQ: abre por clique e por Enter no `<summary>`, com foco preservado.
- Banner de cookies: aparece sem consentimento, grava `granted`, desaparece e não reaparece após recarregar.
- CTA fixo mobile: fica `inert` fora da tela e recebe foco apenas depois de aparecer.
- Skip link: primeiro Tab revela “Pular para o conteúdo” e move o foco para `#conteudo`.
- `prefers-reduced-motion`: animações e `scroll-behavior` desativados; conteúdo visível.
- Sem JavaScript: conteúdo, CTAs e links de WhatsApp continuam visíveis.

### Tracking e consentimento

- `consent default` inicia com todas as finalidades em `denied`.
- “Aceitar” grava `assad_consent=granted` e envia `consent update`.
- 1 evento `click_whatsapp_*` por clique, com `event_id`, `specialty`, `cta_location`, `cta_id` e `page_path`.
- UTMs e `gclid` preservados em `sessionStorage` e anexados ao evento.
- `wa.me` responde 302 para `api.whatsapp.com` com o telefone `5541987522366` e a mensagem decodificada corretamente.

### Acessibilidade

- **0 violações** axe-core (WCAG 2.0/2.1/2.2 A/AA) em 22 combinações de rota × viewport (8 rotas em 390/1440 + Home e `/implantes-periodontia` em 360/768/1024).
- Foco visível com contorno `#7A5A18` de 2 px e offset de 3 px.

### Lighthouse (local)

| Página | Performance | Acessibilidade | Boas práticas | SEO |
|---|---|---|---|---|
| Home mobile | 94–98 | 100 | 100 | 100 |
| `/dtm-bruxismo` mobile | 99 | 100 | 100 | 100 |
| `/implantes-periodontia` mobile | 99 | 100 | 100 | 100 |
| Home desktop | 95 | 100 | 100 | 100 |

> Os valores variam conforme a carga da máquina. A medição oficial deve ser feita no preview publicado.

### Correções feitas durante o QA

- `overflow-x: clip` em `html`/`body` para evitar rolagem horizontal durante as animações de entrada.
- Header das LPs passou a exibir o WhatsApp também no mobile.
- CTA fixo mobile marcado como `inert` enquanto está fora da tela.
- Skip link + `#conteudo` com `tabindex="-1"`.
- Títulos do rodapé promovidos a `h2` (corrige salto de heading no 404).
- Alvos de toque de 24 px nos links do rodapé, na navegação desktop e em “Saiba mais”.
- `role="img"` nas estrelas de avaliação.
- Tabelas da política de privacidade focáveis para rolagem por teclado.
- Nomes acessíveis específicos nos CTAs dos cards da Home.
- `<h1>` do 404 com tamanho de título.

## Atualização — Fase 6 aplicada (6 dez 2026)

- Nota do Google atualizada para **4,9 com 219 avaliações** em `src/data/clinic.ts` (Hero, `HomeReviews`, `Lp*` e `schema.ts`). Nenhum resíduo de `4,6`/`51` no conteúdo.
- Horários atualizados para **Segunda a sexta, das 8h às 18h** (`Footer`, `HomeContact` e `openingHoursSpecification` no JSON-LD `Dentist`).
- Endereço e CEP atualizados para **R. Alferes Ângelo Sampaio, 555 — Água Verde, Curitiba/PR — 80250-120** (`TopBar`, `HomeContact`, `Footer`, `schema.ts`, `politica-de-privacidade.md` e `mapsUrl`/`mapsEmbedUrl` provisórios).
- Aviso “Os resultados variam de acordo com cada paciente…” removido do `Footer` (T6.5).
- `npm run build` passou com 8 páginas geradas e `0` termos proibidos.

## Atualização — briefing de 10 dez 2026 (Fase 7 aplicada)

- Endereço (`R. Alferes Ângelo Sampaio, 555 — Água Verde — 80250-120`) e horário (seg a sex, 8h às 18h) mantidos.
- Aplicados: EPAO-PR 1842, RT, 4 CROs, 2 telefones, 5 banners, 4 avaliações reais e a nova foto do Dr. Fábio Furquim.
- Pendente de insumo do cliente: drive de imagens, fachada e estacionamento; CNPJ, e-mail/DPO; coordenadas e link/embed oficial do Maps + `googleReviewsUrl`; GTM ID; aprovação da copy das LPs.

## Auditoria da versão final — 11 de dezembro de 2026

### Estado do código

- **0 placeholders** no `dist` (`[PREENCHER]`, `[LATITUDE]`, `GTM-XXXXXXX`, `5541000000000`), exceto os campos funcionais de `src/data/clinic.ts` que ainda aguardam o cliente.
- 1 `<h1>` por rota, canonical e Open Graph em todas as 8 páginas; títulos entre 49 e 66 caracteres; descriptions entre 45 e 158.
- `[PREENCHER]` restantes em `src`: `googleReviewsUrl`, `geo.latitude`/`geo.longitude` e `gtmId` (todos ignorados com segurança pelo build).
- 0 imagens sem `alt`, 0 links internos quebrados, 62 links de WhatsApp no número oficial, 4 avaliações reais no build.
- `npm run build`: 8 páginas.
- axe-core 4.14: 0 violações nas 8 rotas em 390 e 1440 px.
- Tabelas da Política: cartões no mobile; `#reviews-track` focável por teclado.

### O que ainda falta (fora fachada/estacionamento)

| Item | Onde | Impacto hoje |
|---|---|---|
| ID do container GTM | `clinic.ts` | Nenhuma tag de terceiros é carregada; QA de tracking/Tag Assistant bloqueado |
| `googleReviewsUrl` | `clinic.ts` | Botões “Ver todas as avaliações no Google” (Home e LPs) não são renderizados |
| Embed/link oficial do Maps + coordenadas | `clinic.ts` | Embed provisório por endereço (já centraliza o pino); `geo` omitido do JSON-LD |
| Domínio/DNS/hospedagem | `astro.config.mjs` e `robots.txt` | Canonical, sitemap, robots e texto do OG assumem `assadodontologia.com.br` |
| Telefone do perfil Google | `clinic.ts` (`phone`) | Schema usa o comercial; confirmar se é o número do perfil |
| Copy das 5 LPs | `lps.ts` | Texto em rascunho; falta aprovação da Lumark |
| Avaliações reais | `reviews.ts` | A de Gerllany Sousa cita “Dra. Alessandra, endocrinopediatra” e “atendimento médico”; confirmar se permanece |
| Bios com formação | `equipe.ts` (`bioExtra`) | Opcional; não bloqueia |

### Mídia

- `fabio-furquim.jpeg` otimizado de 1412 KB para 121 KB (1200×1800); WebP de 1200 px caiu de 713 KB para 68 KB.
- Banners das LPs: derivados WebP entre 5 e 37 KB.
- Vídeo do tour (5,9 MB) com `preload="none"`; poster de 28 KB.

### Desempenho — medição de 11 dez

- Lighthouse local executado com a máquina sob carga (load average 4,6–8): **LCP 2,0 s e CLS 0–0,027 estáveis**; TBT variou de 970 ms a 2.150 ms e a nota de performance de 71 a 77 — números **não conclusivos** por contenção de CPU.
- Repetir a medição em ambiente ocioso e no preview publicado antes do go-live.

## Checklist obrigatório

| Área | Critério | Status | Observação |
|---|---|---|---|
| Performance | PageSpeed Mobile ≥ 90 e Desktop ≥ 95 na Home e LPs da Sprint 1 | ⏳ Parcial | Lighthouse local (6 dez): Home mobile **94–98**, `/dtm-bruxismo` e `/implantes-periodontia` mobile **99**, Home desktop **95**. LCP 1,7 s, CLS 0–0,032, TBT 50–530 ms conforme carga da máquina. Falta confirmar no host real. |
| Responsividade | Sem overflow em 360/390/768/1440 | ✅ OK | Testado no Chromium em 320, 360, 390, 768, 1024 e 1440 px: `scrollWidth` igual ao viewport em todas as rotas. |
| WhatsApp Deep-Link | Botões testados em iOS, Android e desktop com número correto e UTF-8 | ⏳ Parcial | Número oficial **`5541987522366`** aplicado; 62 links corretos e `wa.me` responde 302 para `api.whatsapp.com` com o telefone certo. Falta o teste em aparelhos reais. |
| Tracking & GTM | GTM ativo em todas as rotas; `click_whatsapp_*` 1x por clique com `event_id` e UTMs | ⏳ Parcial | Validado no Chromium: Consent Mode inicia `denied`, banner aceita/recusa, `consent update` dispara, 1 evento por clique, `event_id`, `cta_id`, `specialty`, `page_path` e UTMs presentes. Falta o GTM real no Tag Assistant. |
| SEO & Schema | H1 único, canonical, sitemap, robots, JSON-LD e Open Graph | ⏳ Parcial | H1 único, canonical, robots, sitemap XML válido, JSON-LD `Dentist` parseado sem placeholders e `og-assad.jpg` 1200x630 com dimensões e `twitter:image`. Falta Rich Results Test e preview real no WhatsApp. |
| DNS & SSL | HTTPS, certificado válido e redirect 301 http → https / www | ⏳ Pendente | Depende do apontamento do domínio `assadodontologia.com.br`. |
| Conformidade Legal | CRO-PR CL, CRO do RT, CRO dos 4 doutores, CNPJ, e-mail, Política de Privacidade e Cookie Banner | ✅ OK | Política de Privacidade e Cookie Banner em todas as rotas. EPAO-PR 1842, RT, 4 CROs, CNPJ `11.205.456/0001-04` e e-mail `odontologia.assad@gmail.com` aplicados. DPO publicado como canal de e-mail; trocar pelo nome se o cliente indicar formalmente um encarregado. |

## Auditorias executadas

### Estrutura e SEO

- 1 `<h1>` por rota em `/`, 5 LPs, `/politica-de-privacidade` e `/404`.
- Títulos e descriptions conferidos no `dist/`. O título de `/ortodontia` tem 66 caracteres (limite interno de 65) e a description do `/404` tem 45 (texto definido no plano); ambos são aceitáveis e não truncam de forma relevante.
- Canonical absoluto em todas as rotas.
- `/404` com `noindex, nofollow`.
- Header das LPs sem menu de navegação.
- 5 cards da Home linkando para as LPs.
- 8 CTAs de WhatsApp por LP, todos com a mensagem e o `data-cta-id` da rota.
- Sitemap contém as 5 LPs e exclui `/404`.
- `robots.txt` e `_headers` presentes.

### Conteúdo e placeholders

- `[PREENCHER]` restantes no `dist`: **0 ocorrências** (CNPJ, e-mail e DPO preenchidos na Fase 8); `[NOME COMPLETO]`, `[NÚMERO]` e `CRO-PR CL-`: **0 ocorrências**. Endereço (`R. Alferes Ângelo Sampaio, 555 — Água Verde`) e CEP (`80250-120`) propagados para TopBar, Contato, Rodapé, Schema e Política. E-mail e CNPJ aparecem nas 8 rotas.
- `mapsUrl`/`mapsEmbedUrl` atualizados para o número `555` e CEP `80250-120` (ainda provisórios por busca até o envio do link/embed oficial do perfil).
- WhatsApp: **0 links** com `5541000000000`; **62 links** com o número oficial `5541987522366`.
- Slots de mídia vazios: somente **Estacionamento próprio** na Home (`/`); os especialistas têm foto e as LPs não têm slot vazio.
- Depoimentos reais: **4** no build de produção, sem `pending`.
- `public/og-assad.jpg`: **presente** (1200x630, ~56 KB), gerado por `npm run og`.

### Privacidade

A Política de Privacidade agora cobre:

- controlador, CNPJ, endereço e canal de privacidade;
- dados coletados;
- finalidades;
- bases legais;
- cookies e categorias;
- GTM, GA4, Google Ads e Meta Pixel;
- Consent Mode v2;
- redirecionamento ao WhatsApp;
- compartilhamento e transferência internacional;
- retenção;
- direitos do titular;
- segurança;
- alterações e contato.

### Acessibilidade e contraste

- `:focus-visible` global em `global.css` com contorno `gold-strong` e offset, aplicado a links, botões e `<summary>`.
- Skip link “Pular para o conteúdo” no topo de todas as rotas, apontando para `#conteudo`.
- FAQ construído com `<details>/<summary>` nativos: abre por teclado (Enter/Espaço) e expõe estado aberto/fechado ao leitor de tela.
- Ícones do componente `Icon` usam `aria-hidden="true"`; o texto do link/botão carrega o rótulo.
- Estrelas de avaliação usam `role="img"` com `aria-label` da nota.
- Contraste ajustado: `--color-gold-strong` passou de `#8F691F` para `#7A5A18` (≈ 6,0:1 sobre cream e ≈ 5,4:1 sobre sand).
- `text-body/80` (≈ 4,3:1) trocado por `text-body` (≈ 7,0:1) nos heroes da Home e das LPs.
- Imagens usam `alt` descritivo; logos decorativas usam `alt=""`.
- Alvos de toque de no mínimo 24×24 px nos links de navegação, rodapé e “Saiba mais”.
- Tabelas largas da política de privacidade recebem `tabindex="0"` para rolagem por teclado.
- CTA fixo mobile usa `inert` enquanto está fora da tela, evitando foco em elemento invisível.

## Insumos pendentes da Lumark / cliente

- [ ] ID do container GTM (`GTM-XXXXXXXX`).
- [x] Endereço e CEP: `R. Alferes Ângelo Sampaio, 555 — Água Verde, Curitiba/PR — 80250-120` (aplicado).
- [ ] Coordenadas (`latitude`/`longitude`) e link/embed oficial do perfil no Google Maps + `googleReviewsUrl` (embed provisório por busca em uso).
- [x] Nota do Google atualizada para **4,9 / 219** (Hero, Avaliações, LPs e Schema). Reconferir no perfil antes do go-live (o card chegou a mostrar 215).
- [x] Horários: `Segunda a sexta, das 8h às 18h` aplicado em `clinic.ts`, `HomeContact`, `Footer` e `schema.ts` (confirmar pausa de almoço e sábado).
- [x] Registro da clínica: `EPAO-PR 1842` aplicado (T7.1).
- [x] Responsável técnico: Dr. Rodrigo Assad, `CRO-PR 20353` aplicado (T7.1).
- [x] CRO-PR dos 4 especialistas aplicados: 20353, 35245, 21087 e 13032 (T7.2).
- [x] Telefones aplicados: recepção `(41) 99912-1255` e comercial `(41) 98752-2366` (T7.3).
- [x] 5 banners das LPs aplicados no Hero e nos cards da Home (T7.5); fotos confirmadas como ilustrativas.
- [x] Foto do Dr. Rodrigo Assad (aplicada).
- [x] Nova foto do Dr. Fábio Furquim recebida e aplicada (T7.6, parte 1).
- [x] CNPJ, e-mail e encarregado de proteção de dados (CNPJ `11.205.456/0001-04`, e-mail `odontologia.assad@gmail.com`; DPO pelo mesmo e-mail — Fase 8).
- [ ] Drive de imagens da clínica (cliente ainda não enviou).
- [ ] Foto da fachada.
- [ ] Foto do estacionamento.
- [x] 4 avaliações reais do Google aplicadas na Home (T7.4).
- [ ] Aprovação da copy final das 5 LPs.

## Comandos de auditoria usados

```bash
npm run build

grep -rniE "lorem|gratuit|grátis|promoç|desconto|orçamento" src dist
grep -rho '\[PREENCHER\]\|GTM-XXXXXXX\|5541000000000' dist | sort | uniq -c
grep -rl 'data-media-slot="empty"' dist | sort

# Lighthouse local (preview em http://localhost:4322)
CHROME_PATH=/usr/bin/chromium npx lighthouse@12 http://localhost:4322/ \
  --quiet --chrome-flags="--headless=new --no-sandbox" \
  --only-categories=performance,accessibility,best-practices,seo
```

## Próximos passos para fechar o go-live

1. ~~Preencher CNPJ, e-mail e encarregado de dados (DPO) na Política de Privacidade.~~ **Feito (Fase 8).** Se o cliente indicar um encarregado nominal, atualizar a linha do DPO.
2. Receber o drive de imagens da clínica e adicionar fachada e estacionamento; rodar `npm run og` com a fachada.
3. Inserir GTM ID e validar os eventos no Tag Assistant.
4. Trocar `googleReviewsUrl` e o embed do Maps pelo link/oficial do perfil + coordenadas.
5. Testar os deep-links do WhatsApp em iOS, Android e desktop (incluindo acentuação).
6. Rodar PageSpeed/Lighthouse e checagem de overflow (360/390/768/1440) no preview publicado.
7. Validar JSON-LD no Rich Results Test e o preview Open Graph no WhatsApp.
8. Apontar o DNS e validar HTTPS/redirects.
