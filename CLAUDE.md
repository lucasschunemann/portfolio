# Portfólio do Lucas Schünemann

Site estático em Astro 7 (pt-BR e inglês). Objetivo: **atrair clientes** (produto, UX/UI, design systems e sites).
O site é pessoal, em primeira pessoa ("eu" / "I"). De 20/11 a 02/12/2026 ele foi da Quieto, um estúdio; o Lucas voltou atrás e o texto voltou a ser dele. Não reintroduzir voz de estúdio ("a gente", "we") nem o nome Quieto.
O visual é o "Foco" (09/12/2026, pedido do Lucas): grafite, fotos noturnas dele, uma folha de vidro sobre a foto e uma coisa nítida por vez.
**Menos é mais:** antes de acrescentar, veja o que dá para tirar.

## Visual

Direção "Foco", escolhida pelo Lucas em 09/12/2026 (opção B, "Vidro", de três protótipos). Design: `docs/superpowers/specs/2026-12-09-foco-design.md`; plano: `docs/superpowers/plans/2026-12-09-foco.md`. Substitui o fundo pérola, o retrato de barras, o tema claro e o índigo.
- Ideia: o mundo em volta fica fora de foco e só uma coisa está nítida por vez. Desfoque é para contexto, nunca sobre texto ou tela de projeto.
- Cores em `:root` de `global.css`: fundo `#141412`, texto `#EEEAE2`, secundário `#A9A397`, linhas `#3A3935`, superfícies `#2B2A26`. Âmbar `#D9A25B` só no projeto ativo da lista, no contorno de foco do teclado e no preço "A partir de". `brand/` ficou como arquivo antigo e não é mais importado.
- Uma letra só: Plus Jakarta Sans (troca pedida pelo Lucas em 09/12/2026), títulos em 400 com espaçamento negativo.
- Site só escuro: não há mais botão de tema; a chave `tema` do localStorage é apagada.
- Fotos do Lucas (Kyoto e Xangai) em `src/assets/fotos/`, geradas por `node tools/fotos.mjs <originais>` (tratamento dos posts e versões já desfocadas). Originais em `~/Downloads/redesign-site-foco/fotos/originais/`. Grão de filme só sobre foto, nunca sobre texto.
- Home: a rua de Kyoto fixa atrás (`Backdrop.astro`), com a frase da abertura em degraus no céu (`home.lead`). Ao rolar, a folha de vidro (`[data-sheet]`) sobe: acima da borda a foto é nítida, abaixo aparece a versão desfocada (recorte `--clip`), e a tinta escurece conforme se desce (`--tint`). No contato a foto troca para Xangai (`--contact`). Tudo em `glass()` (`site.ts`), com as contas em `motion.ts`.
- Projetos na home: lista com prévia (`WorkList.astro`). Mouse ou teclado num nome põe a tela dele em foco; no celular cada nome leva a capa e o do meio da tela fica ativo. "Outros projetos" logo abaixo. A capa viaja até o caso (View Transitions).
- Casos: fundo grafite liso, capa nítida; as figuras chegam ao brilho normal enquanto entram na tela (só brilho e opacidade). Os layouts desencontrados das figuras e do Sobre continuam: o Lucas gosta da quebra de expectativa.
- Cabeçalho fixo: transparente na abertura, vidro (`backdrop-filter`, o único do site) quando há conteúdo passando por baixo (`html.glass-on`).
- Movimento: só reage à rolagem, ao mouse e ao teclado. Lenis na roda do mouse (`lerp` 0,07) e nos links para seções; no toque, a rolagem do aparelho. Títulos grandes deslizam com `animation-timeline: view()`. Vídeos dos casos tocam só na tela. Com movimento reduzido nada desliza. Testes: `node --test src/scripts/motion.test.ts`.
- Limpeza de 04/12/2026, a pedido do Lucas ("tirar todos os AI slop da estrutura e UX/UI"). Não devem voltar: fonte mono em rótulos, "Nº 01", "Fig. 1", "Decisão 01", "Retrato, I", contagens ("09 obras"), relógio, barrinhas pulsando, setas em botões e links, "·" separando dados, entrada animada em cada bloco, cortina nas imagens, linha que enche com a rolagem, lista que apaga no hover, "Composto em", "Atualizado em" e o vocabulário de galeria na interface ("Obras", "Luz acesa", "Sala vazia"). As rotas continuam `/obras/`. Também vetados pelo Foco: matriz de pontos, barras, ASCII, glassmorphism de template (borda branca brilhante, manchas de gradiente), neon.

## Como trabalhar aqui

- `npm run dev` (http://localhost:4321). Se der "Another astro dev server is already running": `npx astro dev stop`.
- Depois de trocar dependências, reinicie o dev server (o cache do Vite fica velho).
- `npm run build` precisa passar. Teste desktop (1440) e celular (390) sem rolagem horizontal.
- **Pergunte antes de subir para a `main`.** Commits em português, com o trailer de co-autoria.
- Texto do site em pt-BR, com versão em inglês em `/en/` (`/en/work/<slug>/`, `/en/writing/<slug>/`). O inglês mora em `src/data/site.en.ts` (conteúdo e casos, mesmas chaves de `site.ts`), `src/content/artigos-en/` (artigos, mesmo nome de arquivo) e `ui.en` em `src/i18n.ts` (textos fixos e rotas). Mudou um texto em português? Mude o inglês também; o build reclama se faltar decisão ou legenda. Depoimentos ficam no original, com a tradução marcada ("Translated from Portuguese") embaixo.
- Grafia: **"o neth!"** (masculino). Instagram: `_vonhelden`.
- Não invente métricas nem depoimentos. Só números reais ("5+ anos" confirmado pelo Lucas em 09/10/2026). Depoimento só com as palavras da pessoa, nome e permissão (`material/depoimentos.md`).
- Contraste AA em todo texto, inclusive sobre foto: ao mexer na foto, na tinta do vidro ou no tamanho da frase, medir de novo.

## Mapa

| O quê | Onde |
|---|---|
| Todo o conteúdo (bio, serviços, processo, obras, legendas, layout das figuras) | `src/data/site.ts` |
| O mesmo conteúdo em inglês (só texto) | `src/data/site.en.ts` |
| Rotas por idioma, textos fixos de interface (pt e en) e a junção do conteúdo | `src/i18n.ts` |
| Páginas de verdade (uma por tipo, recebem `lang`); `src/pages/` só as chama | `src/views/` |
| E-mail, WhatsApp e faixas de orçamento do contato | `src/data/contato.ts` |
| Preço de referência por serviço ("A partir de") e status da agenda | `services` e `site.status` em `src/data/site.ts` |
| Textos/artigos (um Markdown cada) | `src/content/artigos/*.md` |
| Imagens e vídeos das obras (pranchas já compostas) | `src/assets/work/<slug>/` |
| Fotos do Lucas (Kyoto, Xangai), geradas por `tools/fotos.mjs` | `src/assets/fotos/` |
| Retratos (o do rio é a foto grande do Sobre) | `src/assets/retratos/` |
| Kit antigo da Quieto (não é mais importado) | `brand/` |
| Foto fixa da home e lista de projetos | `src/components/Backdrop.astro`, `src/components/WorkList.astro` |
| Home / obra / textos | `src/views/Home.astro`, `Room.astro`, `Texts.astro`, `Text.astro` |
| Figura da obra (layouts `full/right/left/center`, imagem ou vídeo) | `src/components/Fig.astro` |
| Diagrama do motor de créditos (só aparece numa obra sem capa; hoje nenhuma) | `src/components/Diagram.astro` |
| Estilo (tokens no `:root`) | `src/styles/global.css` |
| Material bruto e perguntas por obra (não vai pro git) | `material/<slug>/`, `material/<slug>/notas.md` |
| Ferramentas de captura e composição (sites: `compose.mjs`; telas do Figma: `figma.mjs`; clipes das telas do Figma: `clip.mjs`) | `tools/capture/` |
| Contas do vidro (recorte, tinta, item do meio da tela) | `src/scripts/motion.ts` |

Para uma obra nova: um objeto em `projects` (`site.ts`), o texto em inglês em `projects` (`site.en.ts`) e as imagens em `src/assets/work/<slug>/`. As duas páginas saem sozinhas.
Só vai para a lista principal da home quem tem `wall`; o resto fica em "Outros projetos". Textos com `featured: true` aparecem na home.

## Próxima sessão: preencher os casos com o que o Lucas responder

A estrutura dos casos já existe (Desafio, Decisões, Processo, Resultado, "Hoje eu faria diferente"; seções vazias somem).
Veja `docs/PROJETOS.md` (estado obra por obra e fatos já levantados) e as perguntas em `material/<slug>/notas.md`.

- Quando as `notas.md` tiverem respostas: ficha (papel, duração), resultados reais, frases de clientes, processo.
- Acompanha e Acerta estão escondidos desde 10/12/2026 (`hidden` em `src/i18n.ts`): o Lucas está refazendo os dois. Antes abriam a parede (06/12/2026): são os casos principais de UX/UI (produtos da Área Central, dados fictícios nas telas, ver `docs/PROJETOS.md`). Os textos das decisões fui eu que escrevi a partir das telas; o Lucas revisa.
- Os dois têm a seção "Design system" (`system` em `site.ts`, só figuras com legenda): ícones, componentes e um módulo montado, em frames "ds · …" nas páginas de cópia do Figma. E telas em vídeo (`clip.mjs`): no Acerta a capa, o recorte e a gaveta de filtro; no Acompanha o simulador.
- yī: marca fictícia, projeto pessoal (dizer sempre que é estudo). `type: 'Projeto pessoal'` em `site.ts` muda a chamada final e o texto do link; o yī usa `type: 'Web'`.
- neth! já é caso, feito só com o site público. Falta o que só o Lucas tem: telas do painel, quais decisões foram dele, números.
- Fluxo de documentos da Área Central: tem resultado citado na bio; pode virar caso (`material/area-central/notas.md`).
- Analytics do Framer: volume baixo não vai para o site; só proporções que sustentam uma decisão (ex.: "quase nove em cada dez visitas pelo celular").

## Pontos em aberto

- Textos que eu escrevi e o Lucas ainda deve revisar: abertura, serviços, etapas, "Conte sobre o seu projeto", "Eu respondo com os próximos passos", e os desafios e decisões de cada caso (a lista do que confirmar está em cada `notas.md`).
- O site da PF Advogados hoje é de Direito Imobiliário; nasceu para defesa de CNH (Wayback, dez/2024). Isso está no Resultado, a confirmar.
- Respostas do Lucas (04/12/2026): agenda aberta, sem mês de vaga (`site.status`); aceita propostas de emprego, mesmo empregado (não citar no site que está empregado e procurando); landing page costuma levar menos de 20 dias; neth! segue em andamento; não vai levantar duração nem números do Acronos, não perguntar de novo.
- Preços de referência (09/10/2026): sites a partir de R$ 2 mil, produto e UX/UI R$ 8 mil, design systems R$ 15 mil. Faixas do contato: até R$ 5 mil, R$ 5 a 15 mil, acima de R$ 15 mil.
- Depoimentos (09/10/2026): rascunhados por mim e aprovados um a um pelas pessoas, em seis obras (o neth! fica sem, por ser a empresa do Lucas). Novo depoimento segue o mesmo caminho: rascunho em `material/depoimentos.md`, aprovação, publicação.
- Inglês (22/11/2026): traduções minhas, a revisar pelo Lucas. Preços continuam em reais ("From R$ 8k"). As traduções dos depoimentos não passaram pelas pessoas; se preferir, apague `quote.text` em `site.en.ts` e só o original aparece.
- Domínio: lucasschunemann.com (comprado na Cloudflare em 09/12/2026). `site` em `astro.config.mjs` deixa `og:image`, `og:url`, `canonical` e `hreflang` absolutos. Hospedagem sugerida: Cloudflare Pages ligado ao GitHub (build `npm run build`, saída `dist`). `og.jpg` e `og-en.jpg` saem de `tools/capture/og.mjs`.
- E-mail próprio: o Lucas vai mandar.
- O rodapé dos sites novos da WF e do TravelDone ("Site por") ainda leva a lucasvon.framer.website, o portfólio antigo. Trocar por lucasschunemann.com quando o site estiver no ar.
