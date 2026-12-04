# Portfólio do Lucas Schünemann

Site estático em Astro 7 (pt-BR e inglês). Objetivo: **atrair clientes** (produto, UX/UI, design systems e sites).
O site é pessoal, em primeira pessoa ("eu" / "I"). De 20/11 a 02/12/2026 ele foi da Quieto, um estúdio; o Lucas voltou atrás e o texto voltou a ser dele. Não reintroduzir voz de estúdio ("a gente", "we") nem o nome Quieto.
O visual é de catálogo de exposição: cubo branco, texto pequeno, imagens como obras na parede.
**Menos é mais:** antes de acrescentar, veja o que dá para tirar.

## Visual
Da fase Quieto ficaram só cores, fontes, favicon e o motion com barras; `brand/` guarda o kit, mas o logo e o copy do guia não valem mais.
- Cores vêm de `brand/tokens.css` (importado em `Base.astro`); `global.css` aponta `--bg`, `--fg`, `--mute`, `--panel`, `--ok` para elas. O índigo (`--q-indigo` #33456B, `--q-indigo-claro` #9DB0D1) é a cor de ação. Frases como "sem pressa" ou "produto que precisa de calma" estão vetadas.
- Cabeçalho com o nome em texto. Retratos no Sobre (`src/assets/retratos/`). A abertura é um pôster: frase grande embaixo à esquerda e, na metade direita, o retrato do rio feito só de barras (`src/components/BarPortrait.astro`, canvas: meia-tinta com máscara de nitidez; entrada que se acomoda coluna a coluna, barras abaixam e ficam índigo perto do cursor, o retrato abaixa ao rolar, faixa lenta no celular, invertido no tema escuro).
- Motion com barras (o Lucas curte motion design): campo interativo `src/components/Quiet.astro` no rodapé (as barras sobem perto do cursor), status com três barras, fios de seção desenhando, cortina nas imagens e linha do tempo no "Como funciona" (`steps()` em `site.ts`). Tudo para com movimento reduzido.

## Como trabalhar aqui

- `npm run dev` (http://localhost:4321). Se der "Another astro dev server is already running": `npx astro dev stop`.
- Depois de trocar dependências, reinicie o dev server (o cache do Vite fica velho).
- `npm run build` precisa passar. Teste desktop (1440) e celular (390) sem rolagem horizontal.
- **Pergunte antes de subir para a `main`.** Commits em português, com o trailer de co-autoria.
- Texto do site em pt-BR, com versão em inglês em `/en/` (`/en/work/<slug>/`, `/en/writing/<slug>/`). O inglês mora em `src/data/site.en.ts` (conteúdo e casos, mesmas chaves de `site.ts`), `src/content/artigos-en/` (artigos, mesmo nome de arquivo) e `ui.en` em `src/i18n.ts` (textos fixos e rotas). Mudou um texto em português? Mude o inglês também; o build reclama se faltar decisão ou legenda. Depoimentos ficam no original, com a tradução marcada ("Translated from Portuguese") embaixo.
- Grafia: **"o neth!"** (masculino). Instagram: `_vonhelden`.
- Não invente métricas nem depoimentos. Só números reais ("5+ anos" confirmado pelo Lucas em 09/10/2026). Depoimento só com as palavras da pessoa, nome e permissão (`material/depoimentos.md`).
- Tema: segue o aparelho. No rodapé, "Luz: automática / acesa / apagada" (chave `tema` no localStorage). O botão é `button[data-tema]`: o `<html>` também tem `data-luz`.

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
| Retratos | `src/assets/retratos/` |
| Tokens de cor e movimento (kit antigo da Quieto) | `brand/` |
| Home / obra / textos | `src/views/Home.astro`, `Room.astro`, `Texts.astro`, `Text.astro` |
| Figura da obra (layouts `full/right/left/center`, imagem ou vídeo) | `src/components/Fig.astro` |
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

- Textos que eu escrevi e o Lucas ainda deve revisar: abertura, serviços, etapas, "Vamos tirar o seu projeto do papel", "Eu respondo com os próximos passos", e os desafios e decisões de cada caso (a lista do que confirmar está em cada `notas.md`).
- Acompanha fica sem imagens por enquanto (decidido em 09/10/2026): diagrama e duas decisões em texto.
- O site da PF Advogados hoje é de Direito Imobiliário; nasceu para defesa de CNH (Wayback, dez/2024). Isso está no Resultado, a confirmar.
- Status "Próxima vaga: dezembro" (viagem do Lucas). Trocar quando dezembro chegar.
- Preços de referência (09/10/2026): sites a partir de R$ 2 mil, produto e UX/UI R$ 8 mil, design systems R$ 15 mil. Faixas do contato: até R$ 5 mil, R$ 5 a 15 mil, acima de R$ 15 mil.
- Depoimentos (09/10/2026): rascunhados por mim e aprovados um a um pelas pessoas, em seis obras (o neth! fica sem, por ser a empresa do Lucas). Novo depoimento segue o mesmo caminho: rascunho em `material/depoimentos.md`, aprovação, publicação.
- Inglês (22/11/2026): traduções minhas, a revisar pelo Lucas. Preços continuam em reais ("From R$ 8k"). As traduções dos depoimentos não passaram pelas pessoas; se preferir, apague `quote.text` em `site.en.ts` e só o original aparece.
- E-mail e domínio próprios: o Lucas vai mandar.
- Domínio próprio: definir `site` em `astro.config.mjs` e usar URL absoluta no `og:image` (os `hreflang` já viram absolutos quando `site` existir). `og.jpg` e `og-en.jpg` saem de `tools/capture/og.mjs`.
- O rodapé dos sites novos da WF e do TravelDone ("Site por") ainda leva a lucasvon.framer.website, o portfólio antigo. Trocar quando houver domínio.
- Há "—" em títulos e anos (`2025—26`). Na galeria VON o Lucas tirou todo "—" do copy; confirmar se vale aqui.
