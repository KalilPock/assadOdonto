# QA — Assad Odontologia e Saúde

Checklist de aceite pré-go-live espelhando a seção 09 do Briefing Técnico v1.0.
Última verificação de build: **6 de dezembro de 2026**.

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

## Checklist obrigatório

| Área | Critério | Status | Observação |
|---|---|---|---|
| Performance | PageSpeed Mobile ≥ 90 e Desktop ≥ 95 na Home e LPs da Sprint 1 | ⏳ Pendente | Medição real no PageSpeed/Lighthouse ainda não executada. Build sem JS de terceiros; imagens convertidas para WebP; vídeo com `preload="none"`. |
| Responsividade | Sem overflow em 360/390/768/1440 | ⏳ Pendente | Teste visual em dispositivos reais ainda não executado. Código é mobile-first e usa `container-assad`. |
| WhatsApp Deep-Link | Botões testados em iOS, Android e desktop com número correto e UTF-8 | ⏳ Parcial | Número oficial **`5541987522366`** aplicado em `clinic.ts`; os 62 links do build apontam para ele. Falta o teste em dispositivos reais e desktop. |
| Tracking & GTM | GTM ativo em todas as rotas; `click_whatsapp_*` 1x por clique com `event_id` e UTMs | ⏳ Parcial | Código de Consent Mode, atribuição e delegação de clique implementado. GTM não é renderizado enquanto o ID for `GTM-XXXXXXX`; validação no Tag Assistant pendente. |
| SEO & Schema | H1 único, canonical, sitemap, robots, JSON-LD e Open Graph | ⏳ Parcial | H1 único em todas as rotas, canonical e robots corretos, sitemap sem `/404`, JSON-LD válido no build. `og-assad.jpg` 1200x630 presente com `og:image`, dimensões e `twitter:image`. Falta validação no Rich Results Test e preview real no WhatsApp. |
| DNS & SSL | HTTPS, certificado válido e redirect 301 http → https / www | ⏳ Pendente | Depende do apontamento do domínio `assadodontologia.com.br`. |
| Conformidade Legal | CRO-PR CL, CRO do RT, CRO dos 4 doutores, Política de Privacidade e Cookie Banner | ⏳ Parcial | Política de Privacidade reescrita e Cookie Banner presente em todas as rotas. CROs, CNPJ, endereço/CEP e contato ainda estão em `[PREENCHER]`. |

## Auditorias executadas

### Estrutura e SEO

- 1 `<h1>` por rota em `/`, 5 LPs, `/politica-de-privacidade` e `/404`.
- Títulos e descriptions conferidos no `dist/`.
- Canonical absoluto em todas as rotas.
- `/404` com `noindex, nofollow`.
- Header das LPs sem menu de navegação.
- 5 cards da Home linkando para as LPs.
- 8 CTAs de WhatsApp por LP, todos com a mensagem e o `data-cta-id` da rota.
- Sitemap contém as 5 LPs e exclui `/404`.
- `robots.txt` e `_headers` presentes.

### Conteúdo e placeholders

- `[PREENCHER]` restantes no `dist`: **26 ocorrências** (CRO/RT, CNPJ, endereço/CEP, contato/DPO).
- WhatsApp: **0 links** com `5541000000000`; **62 links** com o número oficial `5541987522366`.
- Slots de mídia vazios:
  - Home: foto do Dr. Rodrigo e estacionamento.
  - `/ortodontia`: foto do Dr. Rodrigo no Hero e na seção do especialista.
- Depoimentos reais: **0** no build de produção (lista `pending` filtrada).
- `public/og-assad.jpg`: **presente** (1200x630, ~56 KB), gerado por `npm run og`.

### Privacidade

A Política de Privacidade agora cobre:

- controlador e canal de privacidade;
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
- FAQ construído com `<details>/<summary>` nativos: abre por teclado (Enter/Espaço) e expõe estado aberto/fechado ao leitor de tela.
- Ícones do componente `Icon` usam `aria-hidden="true"`; o texto do link/botão carrega o rótulo.
- Estrelas de avaliação têm `aria-label` com a nota.
- Contraste ajustado: `--color-gold-strong` passou de `#8F691F` para `#7A5A18` (≈ 6,0:1 sobre cream e ≈ 5,4:1 sobre sand).
- `text-body/80` (≈ 4,3:1) trocado por `text-body` (≈ 6,7:1) nos heroes da Home e das LPs.
- Imagens usam `alt` descritivo; logos decorativas usam `alt=""`.

## Insumos pendentes da Lumark / cliente

- [ ] ID do container GTM (`GTM-XXXXXXXX`).
- [ ] Endereço completo com CEP e coordenadas/link do Google Maps.
- [ ] Horários de atendimento.
- [ ] CRO-PR CL da clínica.
- [ ] Nome e CRO-PR do Responsável Técnico.
- [ ] CRO-PR dos 4 especialistas.
- [ ] CNPJ, e-mail e encarregado de proteção de dados.
- [ ] Foto do Dr. Rodrigo Assad.
- [ ] Foto da fachada.
- [ ] Foto do estacionamento.
- [ ] 6 a 8 avaliações reais do Google.
- [ ] Aprovação da copy final das 5 LPs.

## Comandos de auditoria usados

```bash
npm run build

grep -rniE "lorem|gratuit|grátis|promoç|desconto|orçamento" src dist
grep -rho '\[PREENCHER\]\|GTM-XXXXXXX\|5541000000000' dist | sort | uniq -c
grep -rl 'data-media-slot="empty"' dist | sort
```

## Próximos passos para fechar o go-live

1. Preencher `src/data/clinic.ts` com os dados oficiais.
2. Testar os deep-links do número oficial em iOS, Android e desktop (incluindo acentuação).
3. Inserir o GTM ID e validar os eventos no Tag Assistant.
4. Adicionar as fotos pendentes e rodar `npm run og` novamente com a fachada.
5. Inserir as avaliações reais em `src/data/reviews.ts`.
6. Rodar PageSpeed/Lighthouse em produção de preview.
7. Validar JSON-LD no Rich Results Test e o preview Open Graph no WhatsApp.
8. Apontar o DNS e validar HTTPS/redirects.
