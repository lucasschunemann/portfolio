// Pranchas das obras de produto, a partir dos frames exportados do Figma (2x) em material/<slug>/figma/.
// O Figma não é chamado aqui: o script só lê os PNGs. Grava só os arquivos que cada job define e nunca apaga nada.
import fs from 'node:fs';
import sharp from 'sharp';
import { W, H, MARGIN, JPEG, desk, phones, detail, place } from './lib.mjs';

const ROOT = '/Users/lucas/Developer/portfolio/';
const OUT = ROOT + 'src/assets/work/';

const p = (slug, f) => ROOT + 'material/' + slug + '/figma/' + f;
const o = (slug, f) => {
  fs.mkdirSync(OUT + slug, { recursive: true });
  return OUT + slug + '/' + f;
};

// tirado da cor de cada produto e clareado até ficar perto dos tint de compose.mjs
const tint = {
  acompanha: '#dfe8e3',
  acerta: '#dfe3ea',
};

/** recorta (x, y, w, h em px da fonte) e devolve um PNG em memória */
const cut = (src, x, y, w, h) => sharp(src).extract({ left: x, top: y, width: w, height: h }).png().toBuffer();

/** dois recortes lado a lado, na mesma altura, centrados na prancha */
async function side(a, b, bg, file, opts = {}) {
  const gap = opts.gap ?? 80, r = opts.r ?? 18;
  const [ma, mb] = await Promise.all([a, b].map((s) => sharp(s).metadata()));
  const ra = ma.width / ma.height, rb = mb.width / mb.height;
  const h = Math.floor(Math.min(H - 2 * MARGIN, (W - 2 * MARGIN - gap) / (ra + rb)));
  const wa = Math.floor(h * ra), wb = Math.floor(h * rb);
  if (h / ma.height > 2 || h / mb.height > 2) console.warn(`aviso: ${file} amplia a captura mais de 2x, vai ficar sem nitidez`);
  const x = Math.floor((W - (wa + gap + wb)) / 2), y = Math.floor((H - h) / 2);
  await place(
    [
      { src: a, w: wa, h, x, y, r },
      { src: b, w: wb, h, x: x + wa + gap, y, r },
    ],
    W,
    H,
    bg,
    file,
  );
}

/** a primeira dobra de uma tela comprida (o fundo do frame acaba em 900 px; abaixo é transparente) */
const fold = (src, h = 1800) => sharp(src).extract({ left: 0, top: 0, width: 3200, height: h }).flatten({ background: '#ffffff' }).png().toBuffer();

/** uma tela grande e, à direita, a anotação de comportamento que acompanha a tela no Figma */
async function noted(screen, note, bg, file) {
  const gap = 64, sw = 1500, nw = 560;
  const [ms, mn] = await Promise.all([screen, note].map((s) => sharp(s).metadata()));
  const sh = Math.round((ms.height / ms.width) * sw), nh = Math.round((mn.height / mn.width) * nw);
  const x = Math.floor((W - (sw + gap + nw)) / 2), y = Math.floor((H - sh) / 2);
  await place(
    [
      { src: screen, w: sw, h: sh, x, y, r: 18 },
      { src: note, w: nw, h: nh, x: x + sw + gap, y, r: 18 },
    ],
    W,
    H,
    bg,
    file,
  );
}

/** telas em cascata, cada uma um pouco à direita e abaixo da anterior, deixando à vista o topo das de trás */
async function cascade(srcs, bg, file, w = 1500) {
  const metas = await Promise.all(srcs.map((s) => sharp(s).metadata()));
  const hs = metas.map((m) => Math.round((m.height / m.width) * w));
  const n = srcs.length, h = Math.max(...hs);
  const dx = Math.floor((W - 2 * MARGIN - w) / (n - 1)), dy = Math.floor((H - 2 * MARGIN - h) / (n - 1));
  await place(
    srcs.map((src, i) => ({ src, w, h: hs[i], x: MARGIN + dx * i, y: MARGIN + dy * i, r: 18, alpha: 0.22 })),
    W,
    H,
    bg,
    file,
  );
}

const jobs = {
  async acompanha() {
    const a = (f) => p('acompanha', f);
    const out = (f) => o('acompanha', f);
    const bg = tint.acompanha;
    // capa: a tela de produto inteira (o frame tem 900 px, o PNG em 2x não passa da dobra)
    await desk(a('04-1-01-produto.png'), bg, out('01-capa.jpg'), { k: 1.5 }); // abre a parede na largura toda: 1,5x
    // decisão 1: o card Análise de Preços, com loja e região lado a lado
    await detail(a('04-1-01-produto.png'), { x: 2300, y: 145, w: 600, h: 1165 }, bg, out('02-analise-de-precos.jpg'));
    // decisão 2: o card Simulador de alíquotas, na aba Créditos IBS/CBS de Minha loja
    await detail(a('05-1-05-minha-loja-05-mensal.png'), { x: 1670, y: 1380, w: 1225, h: 920 }, bg, out('03-simulador.jpg'));
    // decisão 3: a calculadora e a explicação de margem bruta x markup, só os modais
    await side(
      await cut(a('04-1-04-calculadora-de-margem.png'), 4, 0, 1200, 1210),
      await cut(a('04-1-05-margem-bruta-x-markup.png'), 160, 120, 1104, 1276),
      bg,
      out('04-calculadora.jpg'),
      { r: 44 },
    );
    // processo: as páginas de documentação do arquivo, sem o número grande do rodapé
    await detail(a('docs-03-endereco.png'), { x: 120, y: 260, w: 3600, h: 1200 }, bg, out('05-endereco.jpg'));
    await detail(a('docs-04-status.png'), { x: 120, y: 260, w: 3600, h: 1200 }, bg, out('06-status.jpg'));
    // celular: produto e produto base
    await phones([a('04-4-01-produto-mobile.png'), a('04-4-02-produto-base-mobile.png')], bg, out('07-celular.jpg'), { gap: 140 });
  },
  async acerta() {
    const a = (f) => p('acerta', f);
    const out = (f) => o('acerta', f);
    const bg = tint.acerta;
    // capa: a classificação, na primeira dobra
    await desk(await fold(a('analise-fluxo-inicial-04-classificacao.png')), bg, out('01-capa.jpg'));
    // decisão 1: o recorte desce do Brasil ao estado e à classificação
    await cascade(
      [
        await fold(a('analise-fluxo-inicial-01-inicio.png')),
        await fold(a('analise-fluxo-inicial-03-estado-categoria.png')),
        await fold(a('analise-fluxo-inicial-04-classificacao.png')),
      ],
      bg,
      out('02-recorte.jpg'),
    );
    // decisão 2: a evolução do share, com as marcas da indústria em cor e os concorrentes sem nome
    await detail(a('analise-fluxo-inicial-04-classificacao.png'), { x: 440, y: 3480, w: 2440, h: 960 }, bg, out('03-share.jpg'));
    // decisão 3: as gavetas de filtro, cada opção com uma linha que diz o que ela muda
    await phones(
      [a('analise-filtro-filtros-em-tela-01.png'), a('analise-filtro-marca.png'), a('analise-filtro-data.png')],
      bg,
      out('04-filtros.jpg'),
      { r: 18, gap: 96 },
    );
    // processo: a primeira versão da métrica por quantidade, com a anotação de comportamento ao lado
    await noted(await fold(a('analise-quantidade-v1-02-classificacao-valor.png')), a('anotacoes-classificacao-valor.png'), bg, out('05-anotacao.jpg'));
    // sobra: o radar de mercado
    await desk(await fold(a('radar-01-padrao.png')), bg, out('06-radar.jpg'));
  },
};

/**
 * Design system: três pranchas montadas no próprio Figma (frames "ds · ícones", "ds · componentes" e "ds · módulo",
 * na página de cópias com dados fictícios), exportadas em 2x. Aqui só viram JPEG no tamanho das outras pranchas.
 */
async function ds(slug) {
  for (const f of ['ds-icones', 'ds-componentes', 'ds-modulo']) {
    await sharp(p(slug, f + '.png')).resize(W, H, { fit: 'cover' }).flatten({ background: tint[slug] }).jpeg(JPEG).toFile(o(slug, f + '.jpg'));
  }
}

// node figma.mjs             monta todas
// node figma.mjs acompanha   monta só essa
const only = process.argv.slice(2);
for (const [slug, job] of Object.entries(jobs)) if (!only.length || only.includes(slug)) {
  await job();
  await ds(slug);
}

console.log('ok');
