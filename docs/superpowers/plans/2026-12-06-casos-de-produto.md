# Casos de produto (Acompanha e Acerta): plano de implementação

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Acompanha e Acerta viram casos completos na parede, com pranchas do Figma num padrão que serve para todos os casos.

**Architecture:** As funções de composição saem de `compose.mjs` para `tools/capture/lib.mjs`. Um script novo, `figma.mjs`, lê PNGs exportados do Figma (em `material/<slug>/figma/`) e grava as pranchas em `src/assets/work/<slug>/`. A página da obra não muda; só os dados em `site.ts` e `site.en.ts`.

**Tech Stack:** Node ESM, sharp, `node:test` (embutido, sem dependência nova), Astro 7.

**Spec:** `docs/superpowers/specs/2026-12-06-casos-de-produto-design.md`

## Global Constraints

- Prancha 2400×1500, JPEG `quality: 86, mozjpeg: true, chromaSubsampling: '4:4:4'`, como em `compose.mjs`.
- Canto 18 no desktop, 52 no celular; celular com `hairline`, sem moldura de aparelho.
- Fundo: um tom claro por obra (no `tint`), tirado da cor do produto.
- `compose.mjs` continua com a mesma lista e o mesmo resultado; `figma.mjs` nunca apaga arquivos que não criou.
- PNGs exportados do Figma ficam em `material/` (fora do git).
- Texto do site em primeira pessoa, pt-BR e inglês; sem travessão, sem "Decisão 01", sem rótulo mono, sem número de tela do Figma no texto.
- Nenhuma decisão, papel ou resultado sem confirmação do Lucas nas `notas.md`.
- `npm run build` passa; sem rolagem horizontal em 1440 e 390.
- Commits em português com o trailer de co-autoria; não subir para a `main` sem perguntar.

## Review Focus

- Tela de Figma muito mais alta que larga (a análise do Acerta tem 1600×3868): `desk` não pode encolher até ficar ilegível; o esperado é usar `detail` ou cortar na primeira dobra. Teste em `detailLayout`.
- `sequence` com telas de tamanhos diferentes (um 1600×900 e um 920×900): todas cabem com margem e na ordem certa. Teste em `sequenceLayout`.
- PNG exportado em 1× por engano: a prancha não pode ampliar além de 2× sem avisar. Teste: `fit` devolve `upscaled: true` acima de 2×, e o script imprime um aviso.
- Rodar `compose.mjs` depois de `figma.mjs` não apaga as pranchas novas (Acompanha e Acerta não estão em `jobs` de `compose.mjs`). Conferir na Task 1.
- Tema escuro: as pranchas são JPEG de fundo claro dentro do painel escuro; conferir na Task 5 que não ficam estourando.

---

### Task 1: Funções de composição num módulo comum, com as composições novas

**Files:**
- Create: `tools/capture/lib.mjs`
- Create: `tools/capture/lib.test.mjs`
- Modify: `tools/capture/compose.mjs` (importa de `lib.mjs` em vez de definir `round`, `shadow`, `hairline`, `place`, `desk`, `phones`, `pair`, `raw`)
- Modify: `tools/capture/README.md` (linha nova na tabela para `figma.mjs`)

**Interfaces:**
- Produces, em `lib.mjs`:
  - `W = 2400`, `H = 1500`, `MARGIN = 120`
  - `place(items, W, H, bg, file): Promise<void>` (igual ao atual)
  - `desk`, `phones`, `pair`, `raw` (iguais aos atuais)
  - `fit(w, h, maxW, maxH): { scale: number, w: number, h: number, upscaled: boolean }`; `upscaled` é `true` quando `scale > 2`
  - `sequenceLayout(sizes: {w,h}[], opts?: { step?: number, gap?: number, r?: number }): {w,h,x,y,r}[]`: telas da esquerda para a direita, cada uma `step` px (padrão 90) abaixo da anterior, todas dentro de `MARGIN`
  - `detailLayout(src: {w,h}, crop: {x,y,w,h}): { extract: {left,top,width,height}, w, h, x, y }`: o recorte ampliado e centrado, dentro de `MARGIN`
  - `sequence(srcs: string[], bg, file, opts?)`, `detail(src: string, crop, bg, file)`, `annotated(v1: string, note: string, final: string, bg, file)`: as três composições novas, que usam os layouts acima e `place`

- [ ] **Step 1: Escrever os testes em `lib.test.mjs` (`node:test` e `node:assert/strict`)**

```js
test('sequenceLayout: três desktops cabem com margem, em degrau, na ordem', () => {
  const it = sequenceLayout([{ w: 1600, h: 900 }, { w: 1600, h: 900 }, { w: 920, h: 900 }]);
  for (const i of it) {
    assert.ok(i.x >= MARGIN && i.x + i.w <= W - MARGIN);
    assert.ok(i.y >= MARGIN && i.y + i.h <= H - MARGIN);
  }
  assert.ok(it[0].x < it[1].x && it[1].x < it[2].x);
  assert.ok(it[0].y < it[1].y && it[1].y < it[2].y);
});
test('sequenceLayout: quatro celulares 390×844 cabem', () => { /* mesmas asserções de margem */ });
test('detailLayout: recorte de tela alta fica dentro da margem e mantém a proporção', () => {
  const d = detailLayout({ w: 3200, h: 7736 }, { x: 0, y: 0, w: 3200, h: 1800 });
  assert.ok(d.x >= MARGIN && d.y >= MARGIN && d.x + d.w <= W - MARGIN && d.y + d.h <= H - MARGIN);
  assert.equal(Math.round((d.w / d.h) * 100), Math.round((3200 / 1800) * 100));
  assert.deepEqual(d.extract, { left: 0, top: 0, width: 3200, height: 1800 });
});
test('fit: marca upscaled acima de 2×', () => {
  assert.equal(fit(400, 225, 1840, 1160).upscaled, true);
  assert.equal(fit(3200, 1800, 1840, 1160).upscaled, false);
});
```

- [ ] **Step 2: Rodar e ver falhar**

Run: `node --test tools/capture/lib.test.mjs`
Expected: FAIL, `lib.mjs` não existe.

- [ ] **Step 3: Criar `lib.mjs`**: mover as funções de `compose.mjs` sem mudar o comportamento e escrever `fit`, `sequenceLayout`, `detailLayout`, `sequence`, `detail`, `annotated`. Em `annotated`, a v1 e a final ficam como em `pair`, e a anotação (PNG do frame "anotações" do Figma) vai abaixo da v1, na mesma largura. As composições chamam `console.warn` quando `fit` devolve `upscaled`.

- [ ] **Step 4: Rodar os testes**

Run: `node --test tools/capture/lib.test.mjs`
Expected: PASS, 4 testes.

- [ ] **Step 5: Conferir que `compose.mjs` gera o mesmo resultado**

Run: `cd tools/capture && node compose.mjs yi && git status --short ../../src/assets/work/yi`
Expected: nenhum arquivo alterado (ou só diferenças de bytes sem mudança visual; abrir uma prancha para conferir).

- [ ] **Step 6: Commit**

```bash
git add tools/capture/lib.mjs tools/capture/lib.test.mjs tools/capture/compose.mjs tools/capture/README.md
git commit -m "Composições de prancha num módulo comum, com sequência, detalhe e anotação"
```

### Task 2: Exportar os frames do Figma e montar as folhas de contato

**Respondido em 06/12/2026:** dados fictícios, trocados por nós nas cópias (ver "Respostas do Lucas" na spec). Carregar a skill `figma:figma-use` antes de qualquer `use_figma`.

- [ ] **Step 0: Cópias com dados fictícios.** Em cada arquivo, criar a página "portfólio · dados fictícios", duplicar nela os frames listados no Step 1 (lado a lado, na ordem do fluxo) e trocar nas cópias: marcas, nomes de produto, GTIN, preços, números de loja e região, nome e iniciais de usuário. Nunca editar um frame original. Dados plausíveis e coerentes entre as telas do mesmo caso. Conferir cada cópia com `get_screenshot` antes de exportar. Os IDs das cópias vão para `material/<slug>/notas.md`, ao lado do ID original. O Step 1 exporta as cópias, não os originais.

**Files:**
- Create: `material/acompanha/figma/*.png`, `material/acerta/figma/*.png` (fora do git)
- Create: `material/acerta/notas.md` (as seis perguntas da spec que valem para o Acerta)
- Modify: `material/acompanha/notas.md` (perguntas novas da spec; marcar como resolvida a de "sem imagens")
- Modify: `tools/capture/sheet.mjs` só se ele não aceitar uma pasta qualquer (passar o caminho por argumento)

- [ ] **Step 1: Exportar pelo Figma MCP** (`get_screenshot`, `maxDimension` = 2× o lado maior do frame) e baixar cada URL com `curl -f -L -o`. Nome do arquivo = nome do frame, sem acento e com hífen (ex.: `04-1-01-produto.png`). Frames:
  - Acompanha (`vTBHGbzr2kT3X3ChLvfzia`): `12617:7678` Produto, `11803:32894` Calculadora de margem, `11803:32967` Margem bruta x markup, `12617:12883` Produto mobile, `11803:34569` Produto base mobile, as telas principais de `07 docs fiscais` (procurar o simulador com `get_metadata` na página `11793:26002`), as de `02 onboarding e cloud` e as páginas de docs `12887:17`, `12885:143`, `12886:17`.
  - Acerta (`FCTg9I8qxnsUjij4sSuwW2`): fluxo inicial `511:1002`, `720:2490`, `720:2524`, `527:874`, `106:2701`; filtros `61:1392`, `83:791`, `132:541`; mobile `5:2624`, `894:1354`, `894:1394`, `894:1424`; quantidade v1 `1107:1619`, `1107:1821` com as anotações `1109:2715`, `1109:2723`; e as telas principais de radar de mercado (`845:1640`, procurar com `get_metadata`).
- [ ] **Step 2: Conferir que nenhum PNG saiu em 1×**: `sips -g pixelWidth material/*/figma/*.png`; cada desktop deve ter 3200 px de largura.
- [ ] **Step 3: Folhas de contato**: `node tools/capture/sheet.mjs` para as duas pastas (para mostrar ao Lucas no fim).
- [ ] **Step 4: Anotar em cada `notas.md` qual frame vai em cada figura** (a lista da seção "Os casos" da spec). A escolha é nossa; o Lucas pode trocar depois.

### Task 3: Pranchas e caso do Acompanha

**Bloqueada até:** respostas do Lucas às perguntas 3, 4 e 6 em `material/acompanha/notas.md` e a escolha dos frames (Task 2).

**Files:**
- Create: `tools/capture/figma.mjs`
- Create: `src/assets/work/acompanha/*.jpg`
- Modify: `src/data/site.ts` (objeto `acompanha`)
- Modify: `src/data/site.en.ts` (objeto `acompanha`)

**Interfaces:**
- Consumes: `desk`, `phones`, `sequence`, `detail`, `annotated`, `raw` de `lib.mjs`.
- Produces: `figma.mjs [slug...]` com um `jobs` por obra e `tint` próprio (`acompanha`, `acerta`); grava `01-capa.jpg`, `02-…` em `src/assets/work/<slug>/`, sobrescrevendo só os arquivos que define. O verde do Acompanha: tirar da cor primária em `08 fundamentos` e clarear até um tom perto dos outros `tint`.

- [ ] **Step 1: Escrever `figma.mjs`** com o job `acompanha`: capa (`desk` da tela de produto), uma figura por decisão confirmada, uma do Processo (docs do arquivo) e `phones` com as telas de celular.
- [ ] **Step 2: Rodar** `node tools/capture/figma.mjs acompanha` e abrir cada prancha. Esperado: nenhum aviso de ampliação; texto das telas legível na prancha em 1440.
- [ ] **Step 3: Atualizar o objeto em `site.ts`**: `images` com capa e celular, `fig` em cada decisão, `process` com texto e figura, `role` e `duration` das respostas, desafio sem "seguem para desenvolvimento" (o núcleo está implementado), `result` só se o Lucas confirmar algo, `wall` conforme a resposta 6.
- [ ] **Step 4: Mesmo conteúdo em `site.en.ts`.**
- [ ] **Step 5: Build**: `npm run build`. Esperado: passa, sem aviso de decisão ou legenda faltando.
- [ ] **Step 6: Ver a página** `/obras/acompanha/` e `/en/work/acompanha/` em 1440 e 390 (preview do dev server): sem rolagem horizontal, figuras na ordem do texto.
- [ ] **Step 7: Commit**

```bash
git add tools/capture/figma.mjs src/assets/work/acompanha src/data/site.ts src/data/site.en.ts
git commit -m "Acompanha ganha telas: capa, decisões com figura e processo"
```

### Task 4: Pranchas e caso do Acerta

**Bloqueada até:** respostas às perguntas 2 a 6 em `material/acerta/notas.md` e a escolha dos frames.

**Files:**
- Modify: `tools/capture/figma.mjs` (job `acerta`)
- Create: `src/assets/work/acerta/*.jpg`
- Modify: `src/data/site.ts` (objeto novo em `projects`; `clients` se o cliente ainda não estiver lá)
- Modify: `src/data/site.en.ts` (objeto novo)

- [ ] **Step 1: Job `acerta`**: capa, `sequence` do fluxo inicial, `phones` ou `detail` dos filtros, `annotated` da quantidade v1 contra a final, `phones` do celular.
- [ ] **Step 2: Rodar** `node tools/capture/figma.mjs acerta` e conferir cada prancha (mesmo critério da Task 3).
- [ ] **Step 3: Objeto em `site.ts`**, com `slug: 'acerta'`, `type: 'Produto'`, ficha das respostas, desafio, decisões confirmadas com `fig`, `process` com a prancha anotada, `wall`.
- [ ] **Step 4: Inglês em `site.en.ts`.** Depoimento (`quote`) só se houver um aprovado em `material/depoimentos.md`; se o Lucas quiser um, rascunhar lá e esperar a aprovação da pessoa antes de publicar.
- [ ] **Step 5: Build** e ver `/obras/acerta/` e `/en/work/acerta/` em 1440 e 390.
- [ ] **Step 6: Commit**

```bash
git add tools/capture/figma.mjs src/assets/work/acerta src/data/site.ts src/data/site.en.ts
git commit -m "Acerta entra como caso de produto"
```

### Task 5: Parede, documentação e conferência final

**Files:**
- Modify: `src/data/site.ts` (`wall` dos dois e de quem sair, conforme a resposta 6)
- Modify: `CLAUDE.md` (tirar "Acompanha fica sem imagens", citar o Acerta e `figma.mjs` no mapa)
- Modify: `docs/PROJETOS.md` (linhas do Acompanha e do Acerta; fatos do Figma levantados na spec)
- Modify: memória `portfolio-casos.md` (Acompanha com imagens a partir de 06/12/2026)

- [ ] **Step 1: Ajustar a parede** e ver a home em 1440 e 390, claro e escuro. Esperado: nenhum nome de projeto encostando em outro, sem rolagem horizontal, as pranchas claras sem estourar no tema escuro.
- [ ] **Step 2: Atualizar `CLAUDE.md`, `PROJETOS.md` e a memória.**
- [ ] **Step 3: Procurar travessão no que foi escrito**: `git diff main -- src docs CLAUDE.md | grep '^+' | grep '—'`. Esperado: nada.
- [ ] **Step 4: Build final**: `npm run build`. Esperado: passa.
- [ ] **Step 5: Commit e perguntar ao Lucas antes de subir para a `main`.**

```bash
git add src/data/site.ts CLAUDE.md docs/PROJETOS.md
git commit -m "Acompanha e Acerta na parede; documentação atualizada"
```
