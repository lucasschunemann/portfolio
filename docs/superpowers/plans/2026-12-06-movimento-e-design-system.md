# Movimento e design system: plano de implementação

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans (o Lucas pediu execução sem subagentes). Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Os casos Acompanha e Acerta ganham uma seção de design system. O site ganha movimento que responde a quem mexe: retrato de barras, parede, títulos e telas em vídeo.

**Architecture:** A física das barras e as contas de movimento ficam em funções puras, em `src/scripts/motion.ts`, com teste em `node --test`. Os componentes só desenham. Os títulos usam animação ligada à rolagem em CSS (`animation-timeline: view()`), sem JS. Os clipes saem de um script novo, `tools/capture/clip.mjs`, que monta quadros com sharp a partir dos PNGs do Figma e grava com ffmpeg. As pranchas de design system são montadas no Figma, nas páginas de cópia, e o `figma.mjs` só redimensiona.

**Tech Stack:** Astro 7, TypeScript (Node 25 roda `.ts` direto no `node --test`), canvas 2D, CSS scroll-driven animations, sharp, ffmpeg, Figma MCP (`use_figma`, `download_assets`).

**Spec:** `docs/superpowers/specs/2026-12-06-movimento-e-design-system-design.md`

## Global Constraints

- A página só se mexe quando a pessoa mexe. Exceções: o retrato de barras e o rodapé. Continuam vetados entrada animada em bloco, cortina em imagem e linha que enche com a rolagem.
- Todo efeito tem versão parada com `prefers-reduced-motion: reduce`.
- Nada de dependência nova. Fundo, letra e cores ficam como estão.
- Animação só roda com o elemento visível (IntersectionObserver ou laço que dorme).
- Sem rolagem horizontal em 1440 e em 390. `npm run build` passa.
- Cada clipe abaixo de 1,5 MB.
- Só dados fictícios. No Figma, só a página "portfólio · dados fictícios" de cada arquivo recebe nós novos: Acompanha `vTBHGbzr2kT3X3ChLvfzia`, página `12979:17`; Acerta `FCTg9I8qxnsUjij4sSuwW2`, página `1182:17`.
- Texto: sem travessão (—), sem chavões, legenda diz o que a figura mostra. Português e inglês juntos.
- Commits em português com `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`. Nada sobe para a `main` sem o Lucas pedir.

## Review Focus

1. Troca de tema com o retrato em movimento: as cores mudam e as barras não pulam.
2. Rolar com o dedo sobre a abertura no celular: a página rola normalmente e as barras reagem ao dedo.
3. Voltar do caso para a home pelo botão do navegador: a capa volta para a parede e o Lenis continua funcionando.
4. Largura de 390 com os títulos deslizando: nenhuma rolagem horizontal, nem durante a animação.
5. Movimento reduzido ligado: nada se move sozinho; os vídeos mostram o pôster com controles.

---

### Task 1: Barras vivas no retrato

**Files:**
- Create: `src/scripts/motion.ts`, `src/scripts/motion.test.ts`
- Modify: `src/components/BarPortrait.astro` (o `frame`, o `draw`, os eventos e o comentário do topo)

**Interfaces:**
- Produces:
  - `influence(dx: number, dy: number, r: number): number`: gaussiana entre 0 e 1. Vale 1 em (0, 0) e fica abaixo de 0,02 a partir de `1.6 * r`.
  - `spring(x: number, v: number, goal: number, k: number, damp: number): [number, number]`: um passo de mola. Devolve a nova posição e a nova velocidade.
  - `speedBoost(speed: number): number`: velocidade do cursor em px/ms, convertida num multiplicador entre 1 e 1.8. Vale 1 em 0 e é crescente.
  - Task 2 consome estas funções, e o arquivo cresce nela.

- [ ] **Step 1: Escrever os testes de `influence`, `spring` e `speedBoost` em `motion.test.ts`**

  Asserts:
  - `influence(0,0,100) === 1`
  - `influence(160,0,100) < 0.02`
  - `influence(50,0,100) > influence(80,0,100)`
  - `spring` com goal 1, x 0 e v 0, repetido 200 vezes com k 0.12 e damp 0.78, termina com `|x-1| < 0.001`.
  - Em algum passo, `spring` passa de 1: a mola balança um pouco.
  - `speedBoost(0) === 1`
  - `speedBoost(10) <= 1.8`
  - `speedBoost(0.5) > speedBoost(0.1)`

- [ ] **Step 2: Rodar e ver falhar**

  Run: `node --test src/scripts/motion.test.ts`
  Expected: FAIL, porque o módulo `./motion.ts` não existe.

- [ ] **Step 3: Implementar as três funções em `motion.ts`**

- [ ] **Step 4: Rodar e ver passar**

  Run: `node --test src/scripts/motion.test.ts`
  Expected: todos passam.

- [ ] **Step 5: Ligar no `BarPortrait.astro`**

  - Cada barra ganha velocidade de altura (`hv`), deslocamento lateral (`dx`) e velocidade lateral (`dv`), em `Float32Array`. São zerados no `build`.
  - **Altura, perto do cursor:** a meta é `target * fall * (1 + 0.9 * k * boost)`, com `k = influence(...)`. A barra estica em vez de abaixar, e o teto é 1.9 vez o comprimento útil.
  - **Deslocamento lateral:** a meta é `sign(dx) * k * boost * cell * 0.9`. A barra é empurrada para longe do cursor.
  - **Movimento:** altura e deslocamento andam com `spring`. A entrada atual (com `delay`) e a faixa do celular continuam.
  - **Cor:** sai a regra que pinta de índigo as barras perto do cursor. Fica uma só: barra com `k > 0.35` desenha em `--ok`.
  - **Velocidade do cursor:** calculada no `onMove` com `performance.now()`. Ela decai sozinha no `frame` (×0.9 por quadro).
  - **Toque:** um `touchmove` passivo na seção atualiza `px/py` com o primeiro toque. Ele continua chegando enquanto a página rola. O `touchend` solta o cursor. Não chamar `preventDefault`.
  - **Rolagem:** `fall = 1 - p * 0.9` passa a descer em degraus por coluna. Cada coluna tem um atraso de `(c / cols) * 0.35` no `p`. A abertura se desfaz da esquerda para a direita.
  - **Laço:** dorme quando nada se move e não há cursor, como hoje.
  - **Comentário do topo:** reescrito com o comportamento novo.

- [ ] **Step 6: Conferir no navegador**

  - `preview_start` com o dev server, em 1440.
  - Passar o cursor pela abertura: as barras esticam, se afastam e voltam balançando.
  - Trocar o tema com o cursor parado em cima: as cores trocam sem salto.
  - Em 390 (`resize_window` mobile), arrastar com toque: a página rola.
  - Console sem erro.

- [ ] **Step 7: Commit**

  `git add src/scripts/motion.ts src/scripts/motion.test.ts src/components/BarPortrait.astro`
  Mensagem: "Retrato de barras reage ao cursor, ao dedo e à rolagem".

### Task 2: Parede que acompanha o cursor e capa que viaja

**Files:**
- Modify:
  - `src/scripts/motion.ts` e `motion.test.ts`
  - `src/scripts/site.ts` (nova função `follow()`, chamada no `astro:page-load` como as outras)
  - `src/styles/global.css` (`.work__frame img`, transição entre páginas)

**Interfaces:**
- Consumes: nada da Task 1 além do arquivo.
- Produces: `tilt(x: number, y: number, w: number, h: number, max: number): [number, number]`. Recebe a posição do cursor dentro do quadro e devolve o deslocamento em px, entre `-max` e `max` em cada eixo. No centro vale `[0, 0]`. É simétrico: o canto superior esquerdo dá `[-max, -max]`.

- [ ] **Step 1: Escrever o teste de `tilt`**

  Asserts:
  - `tilt(50,50,100,100,12)` dá `[0,0]`.
  - `tilt(0,0,100,100,12)` dá `[-12,-12]`.
  - `tilt(100,25,100,100,12)` dá `[12,-6]`.
  - `tilt(-50,0,100,100,12)[0] === -12`: o valor fica preso no limite.

- [ ] **Step 2: Rodar e ver falhar**

  Run: `node --test src/scripts/motion.test.ts`
  Expected: FAIL em `tilt`.

- [ ] **Step 3: Implementar `tilt`**

- [ ] **Step 4: Rodar e ver passar**

  Run: `node --test src/scripts/motion.test.ts`
  Expected: todos passam.

- [ ] **Step 5: Implementar `follow()` em `site.ts`**

  - Só roda com `matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)')`.
  - Em cada `a.work`, o `pointermove` grava `--tx` e `--ty` (de `tilt` com max 14) no `.work__frame`, dentro de um `requestAnimationFrame`.
  - O `pointerleave` zera os dois.
  - Os ouvintes são removidos no `astro:before-swap`.

- [ ] **Step 6: CSS da parede**

  - `.work__frame img`: `transform: translate(var(--tx,0), var(--ty,0)) scale(1.06)` com `transition: transform 0.6s var(--ease)`.
  - A ampliação de 1.06 garante que a borda não apareça.
  - Com movimento reduzido, `transform: none`.

- [ ] **Step 7: Capa que viaja**

  - A transição por nome já existe e dura 0.75s. Conferir se a capa cresce da parede até a página do caso, ida e volta.
  - Se o `img` com transform atrapalhar a foto de partida, zerar `--tx/--ty` no clique, antes da troca (`astro:before-preparation`).
  - Ajustar só a curva, se precisar.

- [ ] **Step 8: Conferir no navegador**

  - Em 1440: o cursor sobre Acompanha move a imagem dentro da moldura.
  - Clique: a capa cresce até o caso. Voltar pelo navegador: a capa volta e a roda do mouse continua suave (Lenis).
  - Em 390: a imagem não se mexe.

- [ ] **Step 9: Commit**

  Mensagem: "Parede acompanha o cursor; capa viaja até o caso".

### Task 3: Títulos que deslizam com a rolagem

**Files:**
- Modify: `src/styles/global.css` (`.block__t`, `.diptych h2`, `.contact h2`, `html`/`body`)

- [ ] **Step 1: Medir a largura antes**

  Em 390 e 1440, rodar no navegador `document.documentElement.scrollWidth === innerWidth`.
  Expected: `true`.

- [ ] **Step 2: Escrever a animação em CSS**

  - Dentro de `@supports (animation-timeline: view())` e `@media (prefers-reduced-motion: no-preference)`.
  - `@keyframes slide { from { translate: var(--from) 0 } to { translate: 0 0 } }` com `animation-timeline: view()` e `animation-range: entry 0% cover 50%`.
  - `.block__t` usa `--from: -6vw`. `.block__t--in`, `.diptych h2` e `.contact h2` usam `--from: 6vw`: cada título vem do lado oposto à sua coluna e para no lugar.
  - O título chega parado no ponto de leitura, então ele não balança enquanto alguém lê.

- [ ] **Step 3: Cortar a sobra**

  `overflow-x: clip` no `body` (e não `hidden`, que quebra o `position: sticky`).

- [ ] **Step 4: Conferir**

  - Em 390 e 1440, rolar a home inteira e repetir a medida do Step 1 no topo, no meio e no fim.
  - Expected: `true` nas três.
  - Ver os títulos deslizando no Chrome do painel.

- [ ] **Step 5: Commit**

  Mensagem: "Títulos deslizam até o lugar com a rolagem".

### Task 4: Seção de design system nos casos

**Files:**
- Modify:
  - `src/data/site.ts`: tipo `Project` ganha `system?: Figure[]`; os objetos `acompanha` e `acerta` ganham três figuras cada.
  - `src/data/site.en.ts`: `system?: string[]` com as legendas.
  - `src/i18n.ts`: `localize()` traduz as legendas de `system` e lança "Número de legendas do design system diferente: <slug>" se a contagem não bater; `ui.pt.room.system = 'Design system'` e `ui.en.room.system = 'Design system'`.
  - `src/views/Room.astro`: a seção depois de Processo, com o mesmo `room__text` e o `h2.room__k`, seguida das figuras.
  - `tools/capture/figma.mjs`: um job `ds` por obra.
- Create:
  - `src/assets/work/acompanha/ds-icones.jpg`, `ds-componentes.jpg`, `ds-modulo.jpg`.
  - O mesmo trio em `src/assets/work/acerta/`.

- [ ] **Step 1: Montar as pranchas no Figma**

  - Carregar as skills `figma:figma-use` e `figma:figma-generate-design` antes do primeiro `use_figma`.
  - `create_session` em cada arquivo.
  - Em cada página de cópia, três frames de 1200×750, que exportam em 2× para 2400×1500:
    - `ds · ícones`: instâncias dos ícones do produto em grade, em branco, sobre o tom escuro da obra (Acompanha `#1f3a2e`, Acerta `#25304a`).
    - `ds · componentes`: botões, filtros, tags e tooltips, com estados lado a lado, sobre o tint da obra (`#dfe8e3` / `#dfe3ea`).
    - `ds · módulo`: um módulo de produto montado, com dados fictícios, que não seja o card de Análise de Preços (Acompanha) nem o share (Acerta).
  - Usar instâncias dos componentes originais, sem desanexar. Os originais não mudam.
  - Conferir cada frame com `get_screenshot`.

- [ ] **Step 2: Exportar**

  `download_assets` em 2× para `material/<slug>/figma/ds-icones.png`, `ds-componentes.png` e `ds-modulo.png`.

- [ ] **Step 3: Job `ds` no `figma.mjs`**

  Cada PNG redimensionado para 2400×1500 (`fit: 'cover'`) e gravado em JPEG com as opções de `lib.mjs`.

  Run: `node tools/capture/figma.mjs acompanha && node tools/capture/figma.mjs acerta`
  Expected: os seis `ds-*.jpg`, de 2400×1500, e as pranchas antigas iguais (`git status` só mostra arquivos novos em `src/assets`).

- [ ] **Step 4: Ver o build reclamar antes de existir tradução**

  - Adicionar o tipo e as figuras em `site.ts`, ainda sem nada em `site.en.ts`.
  - Fazer a checagem em `localize()`.

  Run: `npm run build`
  Expected: FAIL com "Número de legendas do design system diferente: acompanha".

- [ ] **Step 5: Legendas em inglês, `ui.room.system` e a seção no `Room.astro`**

  Legendas descritivas, por exemplo "Os ícones do Acompanha, numa grade".

  Run: `npm run build`
  Expected: passa.

- [ ] **Step 6: Conferir**

  - `/obras/acerta/` e `/en/work/acompanha/`, em 1440 e 390.
  - A seção aparece depois de Processo. Os outros casos não mostram a seção.

- [ ] **Step 7: Commit**

  Mensagem: "Design system nos casos Acompanha e Acerta".

### Task 5: Telas em vídeo nos casos

**Files:**
- Modify:
  - `tools/capture/lib.mjs` e `tools/capture/lib.test.mjs` (contas da linha do tempo)
  - `src/data/site.ts` (`video: clip(...)` nas figuras)
  - `src/views/Room.astro` (a capa aceita vídeo)
- Create:
  - `tools/capture/clip.mjs`
  - `src/assets/work/acerta/v-recorte.mp4`, `v-filtro.mp4`, `v-analise.mp4`
  - `src/assets/work/acompanha/v-produto.mp4`

**Interfaces:**
- Produces, em `lib.mjs`:
  - `ease(t)`: easeInOutCubic, que hoje é local em `video.mjs`. Passa para `lib.mjs` e `video.mjs` importa de lá.
  - `timeline(t: number, segs: number[]): [index: number, local: number]`: recebe um tempo entre 0 e 1 e as durações relativas de cada trecho, e devolve o trecho atual e o progresso dentro dele, entre 0 e 1.

- [ ] **Step 1: Testes**

  Asserts:
  - `ease(0) === 0`, `ease(1) === 1`, `ease(0.5) === 0.5`.
  - `timeline(0,[1,1])` dá `[0,0]`.
  - `timeline(0.75,[1,1])` dá `[1,0.5]`.
  - `timeline(1,[1,3])` dá `[1,1]`.

  Run: `node --test tools/capture/lib.test.mjs`
  Expected: FAIL nas duas funções novas.

- [ ] **Step 2: Implementar e ver passar**

  Run: `node --test tools/capture/lib.test.mjs`
  Expected: todos passam, inclusive os 4 antigos.

- [ ] **Step 3: `clip.mjs`**

  - Monta quadros de 1920×1200 com sharp e manda os PNGs para o ffmpeg pelo stdin: `-f image2pipe -framerate 30 -i - -c:v libx264 -pix_fmt yuv420p -crf 26 -movflags +faststart`.
  - Fundo é o tint da obra. A tela fica com canto e sombra como as pranchas (`place` de `lib.mjs`).
  - Três movimentos:
    - `scroll(src)`: uma tela comprida sobe dentro de uma janela de desktop. Parada 1 s, desce em 6 s, parada 1 s.
    - `drawer(base, panel)`: a gaveta entra pela direita em 0,6 s sobre a tela, fica 2 s, sai e espera.
    - `steps(srcs)`: telas trocam com um corte em cruz de 0,4 s e 1,8 s em cada uma.
  - Uso: `node tools/capture/clip.mjs <slug>`. Grava os mp4 e o primeiro quadro como `.jpg`, com o mesmo nome, para servir de pôster.
  - Fontes:
    - `v-recorte`: steps das dobras de `01-inicio`, `03-estado-categoria` e `04-classificacao`.
    - `v-filtro`: drawer de `04-classificacao` com a gaveta de filtro da cópia.
    - `v-analise`: scroll de `04-classificacao`.
    - `v-produto`: scroll de `04-1-01-produto`.

  Run: `node tools/capture/clip.mjs acerta && node tools/capture/clip.mjs acompanha && ls -l src/assets/work/*/v-*.mp4`
  Expected: quatro mp4, cada um abaixo de 1,5 MB (1 572 864 bytes). Se algum passar, subir o `-crf` para 30.

- [ ] **Step 4: Ligar os vídeos**

  - Acerta: a decisão 1 usa o pôster de `v-recorte` com `video: clip('acerta/v-recorte')`. A decisão 3 usa `v-filtro`. A capa (`images[0]`) ganha `video: clip('acerta/v-analise')`.
  - Acompanha: a capa ganha `video: clip('acompanha/v-produto')`.
  - As pranchas paradas que saem (`02-recorte`, `04-filtros`) continuam no disco e só saem de `site.ts`.
  - Na parede, a imagem continua sendo a prancha da capa.

- [ ] **Step 5: A capa aceita vídeo no `Room.astro`**

  - Com `cover.video`, a capa vira o mesmo `<video data-clip muted loop playsinline>` do `Fig.astro`, com pôster.
  - O vídeo fica dentro do `.fig__frame` que tem o `transition:name`.

  Run: `npm run build`
  Expected: passa.

- [ ] **Step 6: Conferir**

  - `/obras/acerta/` em 1440: os vídeos tocam ao aparecer e param ao sair.
  - A capa viaja da parede (imagem) para o caso (vídeo com pôster igual).
  - Com movimento reduzido emulado, aparece o pôster com controles.

- [ ] **Step 7: Commit**

  Mensagem: "Telas do Acerta e do Acompanha em vídeo".

### Task 6: Documentação e conferência final

**Files:**
- Modify: `CLAUDE.md`, `docs/PROJETOS.md`, memória `portfolio-casos.md`

- [ ] **Step 1: `CLAUDE.md`**

  - O item "Motion" passa a dizer que a página só se mexe quando a pessoa mexe, e lista o que reage: retrato, parede, títulos, vídeos dos casos. Retrato e rodapé são as exceções.
  - Os vetos ficam.
  - No mapa entram `src/scripts/motion.ts` e `tools/capture/clip.mjs`, e a seção de design system (`system` em `site.ts`).

- [ ] **Step 2: `docs/PROJETOS.md`**

  As pranchas de design system e os vídeos de cada caso.

- [ ] **Step 3: Conferência**

  Run: `node --test src/scripts/motion.test.ts tools/capture/lib.test.mjs && npm run build`
  Expected: tudo passa.

  No navegador, em 1440 e 390: home, `/obras/acompanha/`, `/obras/acerta/`, `/en/`. Checar:
  - sem rolagem horizontal;
  - console limpo;
  - os 5 itens da Review Focus.

- [ ] **Step 4: Commit**

  Mensagem: "Documentação do movimento e do design system".

- [ ] **Step 5: Mostrar ao Lucas**

  - Capturas das pranchas de design system e de cada efeito.
  - Perguntar se sobe para a `main`.
  - A escolha dos módulos e frames das pranchas vai nessa mesma conversa, junto com as capturas. Isso desloca o "antes de compor" do spec para "antes de subir"; registro como decisão minha no ledger.
