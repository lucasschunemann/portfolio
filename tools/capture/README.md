# Captura e composição das pranchas

Scripts Node (ESM) que tiram capturas de sites no ar e montam as pranchas das obras. Usam `playwright-core` e `sharp`
(devDependencies). É preciso um Chromium: por padrão o do cache do Playwright; ou `CHROME_PATH=/caminho/do/chrome`.

| Script | Faz |
|---|---|
| `capture.mjs <slug> <url>` | desktop (1440 em 2x) e celular (390 em 3x), rolando a página; salva em `out/<slug>/`. `HIDE='seletor'` esconde um aviso de cookies sem clicar nele |
| `pages.mjs <slug> <url...>` | páginas internas específicas (rolagem 0 e 820 px) |
| `dark.mjs` | exemplo de captura com `colorScheme: dark` (Acronos) |
| `links.mjs <url>` | lista os links internos de um site |
| `von2.mjs`, `von3.mjs` | exemplos de captura do mundo 3D da VON (clica, abre caso, troca para noite) |
| `yi.mjs` | seções alinhadas do yī em inglês e chinês, celular e o vídeo da infusão gravado em tempo real (`node yi.mjs foto` pula o vídeo) |
| `figma.mjs` | (em construção) pranchas dos casos de produto a partir de PNGs exportados do Figma, com `sequence`, `detail` e `annotated` de `lib.mjs` |
| `sheet.mjs` | folhas de contato (`sheet-<slug>.jpg`) para escolher as melhores capturas |
| `lib.mjs` | funções de composição compartilhadas (`desk`, `phones`, `pair`, `raw`, `sequence`, `detail`, `annotated`); testes: `node --test lib.test.mjs` |
| `compose.mjs [slug...]` | monta as pranchas em passe-partout e grava em `src/assets/work/`; com slugs, só as dessas obras |
| `video.mjs <slug> <url> <nome>` | vídeo curto de rolagem no celular (ou no desktop, com `--desk`), no mesmo passe-partout; `--from`/`--max` limitam o trecho. Grava `<nome>.mp4` e o pôster `<nome>.jpg` em `src/assets/work/<slug>/` |
| `og.mjs` | gera `public/og.jpg`: logo, frase da abertura e campo de barras (não precisa do dev server) |

Fluxo: `node capture.mjs <slug> <url>` → `node sheet.mjs` → olhar as folhas → ajustar e rodar `node compose.mjs`.

Atenção: `compose.mjs` **apaga e recria** as pranchas das obras listadas nele (os vídeos e os pôsteres ficam). Antes de rodar,
confira a lista no topo do arquivo e lembre de que o resultado precisa bater com os nomes usados em `src/data/site.ts`.
