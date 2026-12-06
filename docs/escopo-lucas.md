Pendências do Site — Assad Odontologia e Saúde
Revisão do link https://assad-odonto.netlify.app/ contra o Briefing Técnico v1.0 (Lumark & Co., novembro de 2026). Data da revisão: 6 de dezembro de 2026.
Resumo
O link publicado contém apenas a Home e a Política de Privacidade. O escopo do briefing é a Home, cinco landing pages 

. Os itens que bloqueiam a publicação estão na seção 1. Os ajustes de conteúdo e SEO estão na seção 2. A seção 3 lista o que não dá para verificar pelo link e precisa ser validado no build e no go-live.
1. Bloqueia o go-live
1.	Landing pages ausentes. Faltam /dtm-bruxismo e /implantes-periodontia (Sprint 1), /ortodontia e /harmonizacao-orofacial (Sprint 2), /odontopediatria (Sprint 3) e /404 (Sprint 1). Os cards de especialidade da Home devem linkar para a LP correspondente, além do botão de WhatsApp (brief, seção 08). Hoje levam direto ao WhatsApp.
2.	Número de WhatsApp de placeholder. Todos os botões usam 5541000000000. Substituir pelo número comercial oficial no formato 5541XXXXXXXXX e testar o deep-link em iOS, Android e desktop, com acentuação UTF-8 correta.
3.	Dados legais em aberto. Pendentes: CRO-PR CL da clínica, nome e CRO-PR do Responsável Técnico, CRO-PR dos 4 especialistas (hoje em [PREENCHER]), endereço completo com CEP e horários de atendimento. Pela seção 07 do brief, nada vai ao ar sem esses dados.
4.	Política de Privacidade incompleta. A página tem campos em aberto ([Inserir data], CNPJ, nome da clínica, endereço e contato). O texto também não cita cookies, GA4, Pixel nem o redirecionamento ao WhatsApp, exigidos pelo brief (seção 07, item 3). Para Google Ads e Meta Ads, a página precisa estar completa.
5.	Mapa como placeholder. A seção "Mapa da clínica" exibe o logo do site no lugar do mapa. Implementar iframe do Google Maps com facade ou loading="lazy", sem carregar na renderização inicial (seção 06).
6.	Avaliações sem depoimentos. O brief pede carrossel com depoimentos reais do Google e link externo com rel="noopener noreferrer". O site mostra apenas o selo 4,6 com 51 avaliações. Selecionar de 6 a 8 avaliações reais (insumo pendente da Lumark).
2. Ajustes de conteúdo e SEO
1.	Title da Home. Trocar "Clínica - Odontologia Integrada" por "Assad Odontologia e Saúde │ Dentista Particular em Curitiba" (brief, seção 05). O og:title deve seguir o mesmo texto.
2.	Mensagens pré-preenchidas dos cards da Home. A matriz da seção 04 define "Olá! Vim pela página de [especialidade] e gostaria de agendar..." para cada rota. O site usa outra redação ("Vim pelo site… com Dra. Yasmin Abdulla"). Como essas frases servem de gatilho de classificação no comercial, alinhar à matriz. As mensagens da Navbar, do Hero e do CTA final já batem.
3.	Repetição de fotos na Estrutura. Recepção e sala de espera aparecem tanto no Hero quanto na seção Estrutura. O brief pede de 4 a 6 fotos reais e distintas em bento grid.

5.	Apontar para assadodontologia.com.br. Confirmar que o domínio já está apontado ou ajustar a canonical para o domínio de produção.
3. Não verificado pelo link
Estes itens podem existir e não aparecer na leitura de texto. Validar no build e antes do DNS virar.
•	GTM: container instalado no head e noscript logo após o body. Nenhum GTM ID visível na leitura.
•	Eventos de WhatsApp: click_whatsapp_* disparando uma vez por clique, com event_id e UTMs preservadas. Conferir no Google Tag Assistant, modo Preview.
•	Atributos data-cta-id nos botões de WhatsApp.
•	JSON-LD Dentist no head da Home. Pode ter sido removido pela leitura de texto. Validar no Rich Results Test.
•	Banner de cookies com Google Consent Mode v2.
•	Barra fixa mobile (StickyMobileCTA): aparece abaixo de 768px após 400px de scroll, sem sobrepor o banner de cookies.
•	sitemap.xml, robots.txt, canonical em todas as rotas e headers de segurança (arquivo _headers).
•	Métricas: PageSpeed Mobile >= 90 e Desktop >= 95; LCP < 2,5 s, CLS < 0,1, INP < 200 ms.
•	Contraste: botão dourado #B58932 com texto branco precisa de 4,5:1 (WCAG AA). Se não passar, usar #9B7222 ou #8F691F.
4. Conforme o briefing
•	Os 9 blocos da Home estão presentes e na ordem da seção 08: Hero, Diferenciais, Especialidades, Corpo clínico, Estrutura, Avaliações, Jornada, FAQ e CTA final com mapa e rodapé.
•	As 4 objeções do FAQ (convênios, estacionamento, valores antes da avaliação e atendimento familiar) são as mesmas do brief.
•	A meta description da Home confere com o brief.
•	O selo 4,6 com 51 avaliações aparece no Hero.
•	As mensagens da Navbar, do Hero e do CTA final batem com a matriz.
•	
•	O aviso "Os resultados variam de acordo com cada paciente" está presente no rodapé. \acho q nem precisa migo

















https://share.google/SSTWN4k1U8AR9PTHA



R. Alferes Ângelo Sampaio, 542-618 - Água Verde, Curitiba,
    