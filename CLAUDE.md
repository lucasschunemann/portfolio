# Portfólio do Lucas Schünemann

Site estático em Astro 7 (pt-BR e inglês). Objetivo: **atrair clientes** (produto, UX/UI, design systems e sites).
O site é pessoal, em primeira pessoa ("eu" / "I"). De 20/11 a 02/12/2026 ele foi da Quieto, um estúdio; o Lucas voltou atrás e o texto voltou a ser dele. Não reintroduzir voz de estúdio ("a gente", "we") nem o nome Quieto.
O visual é limpo, na direção da Apple: branco, letra do sistema, títulos grandes, imagens em molduras arredondadas.
**Menos é mais:** antes de acrescentar, veja o que dá para tirar.

## Visual
Refeito em 03/12/2026, quando o Lucas pediu para tirar a "cara de IA" e puxar para o design da Apple, sem mudar a estrutura.
- Tokens no `:root` de `src/styles/global.css` (claro e escuro). Branco/preto, cinza `--panel`, e o índigo (`--ok`, #33456B / #9DB0D1) só em botões e links. O kit `brand/` não é mais importado.
- Letra: São Francisco nos aparelhos da Apple (`-apple-system`), Inter nos outros. Uma família só. Títulos em 600.
- Conteúdo com no máximo 1280 px, alinhado à esquerda. Cabeçalho translúcido. Faixas cinzas (`block--panel`, `.cta`) no lugar de fios.
- A abertura é a frase à esquerda e o retrato do rio feito de barras à direita (`src/components/BarPortrait.astro`). É a única animação que começa sozinha e a única assinatura visual: o resto da página fica quieto.
- Saíram e não devem voltar: fundo creme, fonte mono, "Nº 01", "Fig. 1", "Decisão 01", relógio, barrinhas pulsando, setas em botões, pontos separando dados, animação de entrada em cada bloco, campo de barras no rodapé, e o vocabulário de galeria ("Obras", "Luz acesa", "Sala vazia"). Na interface é "Projetos" e "Tema"; as rotas continuam `/obras/`.
- Frases como "sem pressa" ou "produto que precisa de calma" estão vetadas.

## Como trabalhar aqui

- `npm run dev` (http://localhost:4321). Se der "Another astro dev server is already running": `npx astro dev stop`.
- Depois de trocar dependências, reinicie o dev server (o cache do Vite fica velho).
- `npm run build` precisa passar. Teste desktop (1440) e celular (390) sem rolagem horizontal.
- **Pergunte antes de subir para a `main`.** Commits em português, com o trailer de co-autoria.
- Texto do site em pt-BR, com versão em inglês em `/en/` (`/en/work/<slug>/`, `/en/writing/<slug>/`). O inglês mora em `src/data/site.en.ts` (conteúdo e casos, mesmas chaves de `site.ts`), `src/content/artigos-en/` (artigos, mesmo nome de arquivo) e `ui.en` em `src/i18n.ts` (textos fixos e rotas). Mudou um texto em português? Mude o inglês também; o build reclama se faltar decisão ou legenda. Depoimentos ficam no original, com a tradução marcada ("Translated from Portuguese") embaixo.
- Grafia: **"o neth!"** (masculino). Instagram: `_vonhelden`.
- Não invente métricas nem depoimentos. Só números reais ("5+ anos" confirmado pelo Lucas em 09/10/2026). Depoimento só com as palavras da pessoa, nome e permissão (`material/depoimentos.md`).
- Tema: segue o aparelho. No rodapé, "Tema: automático / claro / escuro". A chave `tema` no localStorage guarda `acesa` ou `apagada`, e o `<html>` leva `data-luz` (nomes antigos, mantidos para não perder a escolha de ninguém).

## Mapa

| O quê | Onde |
|---|---|
| Todo o conteúdo (bio, serviços, processo, obras, legendas) | `src/data/site.ts` |
| O mesmo conteúdo em inglês (só texto) | `src/data/site.en.ts` |
| Rotas por idioma, textos fixos de interface (pt e en) e a junção do conteúdo | `src/i18n.ts` |
| Páginas de verdade (uma por tipo, recebem `lang`); `src/pages/` só as chama | `src/views/` |
| E-mail, WhatsApp e faixas de orçamento do contato | `src/data/contato.ts` |
| Preço de referência por serviço ("A partir de") e status da agenda | `services` e `site.status` em `src/data/site.ts` |
| Textos/artigos (um Markdown cada) | `src/content/artigos/*.md` |
| Imagens e vídeos das obras (pranchas já compostas) | `src/assets/work/<slug>/` |
| Retratos | `src/assets/retratos/` |
| Kit antigo da Quieto (não é mais usado pelo site) | `brand/` |
| Home / obra / textos | `src/views/Home.astro`, `Room.astro`, `Texts.astro`, `Text.astro` |
| Figura do projeto (imagem ou vídeo) | `src/components/Fig.astro` |
| Diagrama do Acompanha | `src/components/Diagram.astro` |
| Estilo (tokens no `:root`) | `src/styles/global.css` |
| Material bruto e perguntas por obra (não vai pro git) | `material/<slug>/`, `material/<slug>/notas.md` |
| Ferramentas de captura e composição | `tools/capture/` |

Para uma obra nova: um objeto em `projects` (`site.ts`), o texto em inglês em `projects` (`site.en.ts`) e as imagens em `src/assets/work/<slug>/`. As duas páginas saem sozinhas.
Só vai para a parede da home quem tem `wall`; o resto fica no índice. Textos com `featured: true` aparecem na home.

## Próxima sessão: preencher os casos com o que o Lucas responder

A estrutura dos casos já existe (Desafio, Decisões, Processo, Resultado, "Hoje eu faria diferente"; seções vazias somem).
Veja `docs/PROJETOS.md` (estado obra por obra e fatos já levantados) e as perguntas em `material/<slug>/notas.md`.

- Quando as `notas.md` tiverem respostas: ficha (papel, duração), resultados reais, frases de clientes, processo.
- yī é o Nº 01 desde 03/12/2026 (marca fictícia, projeto pessoal: dizer sempre que é estudo). `type: 'Projeto pessoal'` em `site.ts` muda a chamada final e o texto do link; o yī usa `type: 'Web'`.
- neth! já é caso (Nº 02), feito só com o site público. Falta o que só o Lucas tem: telas do painel, quais decisões foram dele, números.
- Fluxo de documentos da Área Central: tem resultado citado na bio; pode virar caso (`material/area-central/notas.md`).
- Analytics do Framer: volume baixo não vai para o site; só proporções que sustentam uma decisão (ex.: "quase nove em cada dez visitas pelo celular").

## Pontos em aberto

- Textos que eu escrevi e o Lucas ainda deve revisar: abertura, serviços, etapas, "Fale comigo sobre o seu projeto", "Eu respondo com os próximos passos", e os desafios e decisões de cada caso (a lista do que confirmar está em cada `notas.md`).
- Acompanha fica sem imagens por enquanto (decidido em 09/10/2026): diagrama e duas decisões em texto.
- O site da PF Advogados hoje é de Direito Imobiliário; nasceu para defesa de CNH (Wayback, dez/2024). Isso está no Resultado, a confirmar.
- Status "Próxima vaga: dezembro" (viagem do Lucas). Trocar quando dezembro chegar.
- Preços de referência (09/10/2026): sites a partir de R$ 2 mil, produto e UX/UI R$ 8 mil, design systems R$ 15 mil. Faixas do contato: até R$ 5 mil, R$ 5 a 15 mil, acima de R$ 15 mil.
- Depoimentos (09/10/2026): rascunhados por mim e aprovados um a um pelas pessoas, em seis obras (o neth! fica sem, por ser a empresa do Lucas). Novo depoimento segue o mesmo caminho: rascunho em `material/depoimentos.md`, aprovação, publicação.
- Inglês (22/11/2026): traduções minhas, a revisar pelo Lucas. Preços continuam em reais ("From R$ 8k"). As traduções dos depoimentos não passaram pelas pessoas; se preferir, apague `quote.text` em `site.en.ts` e só o original aparece.
- E-mail e domínio próprios: o Lucas vai mandar.
- Domínio próprio: definir `site` em `astro.config.mjs` e usar URL absoluta no `og:image` (os `hreflang` já viram absolutos quando `site` existir). `og.jpg` e `og-en.jpg` saem de `tools/capture/og.mjs`.
- O rodapé dos sites novos da WF e do TravelDone ("Site por") ainda leva a lucasvon.framer.website, o portfólio antigo. Trocar quando houver domínio.
