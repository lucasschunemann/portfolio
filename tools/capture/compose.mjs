import fs from 'node:fs';
import { desk, phones, pair, raw } from './lib.mjs';

const OUT = '/Users/lucas/Developer/portfolio/src/assets/work/';
const SRC = new URL('./out/', import.meta.url).pathname;
const OLD = '/Users/lucas/Developer/portfolio/src/assets/work/';

const p = (slug, f) => SRC + slug + '/' + f;
const o = (slug, f) => {
  fs.mkdirSync(OUT + slug, { recursive: true });
  return OUT + slug + '/' + f;
};

const tint = {
  yi: '#e2e3dc',
  neth: '#ece3de',
  acronos: '#e9e6e8',
  'pf-advogados': '#e6e1dc',
  'wf-odontologia': '#e5ded7',
  traveldone: '#e9e5ee',
  real: '#e2e7eb',
  von: '#d9e6f2',
};

/** apaga as pranchas antigas da obra, mas guarda os vídeos e os pôsteres deles (feitos por video.mjs) */
function clear(slug) {
  const dir = OUT + slug + '/';
  if (!fs.existsSync(dir)) return;
  const files = fs.readdirSync(dir);
  const keep = new Set(files.filter((f) => f.endsWith('.mp4')).flatMap((f) => [f, f.replace(/\.mp4$/, '.jpg')]));
  for (const f of files) if (!keep.has(f)) fs.rmSync(dir + f);
}

const jobs = {
  async yi() {
    clear('yi');
    const yi = (f) => p('yi', f);
    await desk(yi('d-00.png'), tint.yi, o('yi', '01-capa.jpg'));
    await desk(yi('x-prateleira-en.png'), tint.yi, o('yi', '02-prateleira.jpg'));
    // 03-infusao (vídeo) e as capturas x-*: node yi.mjs
    await pair(yi('x-cartoes-en.png'), yi('x-cartoes-zh.png'), tint.yi, o('yi', '04-idiomas.jpg'));
    await phones([yi('m-00.png'), yi('m-01.png'), yi('x-m-prateleira.png')], tint.yi, o('yi', '05-celular.jpg'));
  },
  async neth() {
    clear('neth');
    await desk(p('neth', 'd-00.png'), tint.neth, o('neth', '01-capa.jpg'));
    await phones([p('neth', 'm-00.png'), p('neth', 'm-03.png'), p('neth', 'm-05.png')], tint.neth, o('neth', '02-celular.jpg'));
    await desk(p('neth', 'd-05.png'), tint.neth, o('neth', '03-metodo.jpg'));
    await desk(p('neth', 'x-empresas-ve.png'), tint.neth, o('neth', '04-empresas.jpg'));
  },
  async acronos() {
    clear('acronos');
    await desk(p('acronos', 'x-dark-auto.png'), '#2c2b2e', o('acronos', '01-capa.jpg'), { alpha: 0.4, line: 'rgba(255,255,255,0.08)' });
    await desk(p('acronos', 'd-00.png'), tint.acronos, o('acronos', '02-claro.jpg'));
    await desk(p('acronos', 'p-projects-1.png'), tint.acronos, o('acronos', '03-componentes.jpg'));
    await desk(p('acronos', 'p-cores-0.png'), tint.acronos, o('acronos', '04-cores.jpg'));
    await desk(p('acronos', 'p-botoes-0.png'), tint.acronos, o('acronos', '05-botoes.jpg'));
    await phones([p('acronos', 'm-00.png'), p('acronos', 'm-01.png'), p('acronos', 'm-04.png')], tint.acronos, o('acronos', '06-celular.jpg'));
    await phones([p('acronos', 'm-00.png')], tint.acronos, o('acronos', '00-parede.jpg'), { W: 1600, H: 2000, ph: 1640, r: 64 });
  },
  async 'pf-advogados'() {
    clear('pf-advogados');
    await desk(p('pf-advogados', 'd-00.png'), tint['pf-advogados'], o('pf-advogados', '01-capa.jpg'));
    await desk(p('pf-advogados', 'd-01.png'), tint['pf-advogados'], o('pf-advogados', '02-servicos.jpg'));
    await desk(p('pf-advogados', 'd-03.png'), tint['pf-advogados'], o('pf-advogados', '04-duvidas.jpg'));
    // 05-rolagem (vídeo): node video.mjs pf-advogados https://passigfirmino.adv.br 05-rolagem --down 10 --max 99999
  },
  // segunda versão, em código (2026); a primeira, em Framer, segue em wfodontologia.framer.website
  async 'wf-odontologia'() {
    clear('wf-odontologia');
    const wf = (f) => p('wf-odontologia', f);
    await desk(wf('d-00.png'), tint['wf-odontologia'], o('wf-odontologia', '01-capa.jpg'));
    await pair(wf('x-antes.png'), wf('d-00.png'), tint['wf-odontologia'], o('wf-odontologia', '02-antes-depois.jpg'));
    await desk(wf('d-03.png'), tint['wf-odontologia'], o('wf-odontologia', '03-especialidades.jpg'));
    await desk(wf('d-05.png'), tint['wf-odontologia'], o('wf-odontologia', '04-clinicas.jpg'));
    await phones([wf('m-00.png'), wf('m-04.png'), wf('m-07.png')], tint['wf-odontologia'], o('wf-odontologia', '05-celular.jpg'));
  },
  // segunda versão, em código (2026)
  async traveldone() {
    clear('traveldone');
    const td = (f) => p('traveldone', f);
    await desk(td('d-00.png'), tint.traveldone, o('traveldone', '01-capa.jpg'));
    // 02-viagens (vídeo): node video.mjs traveldone https://traveldone.vercel.app 02-viagens --desk --tint '#e9e5ee' --from 4545 --max 8899 --down 9
    await desk(td('d-11.png'), tint.traveldone, o('traveldone', '03-depoimentos.jpg'));
    await desk(td('x-preco.png'), '#2a1430', o('traveldone', '04-preco.jpg'), { alpha: 0.4, line: 'rgba(255,255,255,0.08)' });
    await phones([td('m-00.png'), td('m-03.png'), td('m-08.png')], tint.traveldone, o('traveldone', '05-celular.jpg'));
  },
  async real() {
    clear('real');
    await desk(p('real', 'd-00.png'), tint.real, o('real', '01-capa.jpg'));
    await desk(p('real', 'd-01.png'), tint.real, o('real', '02-projeto.jpg'));
    await phones([p('real', 'm-00.png'), p('real', 'm-01.png'), p('real', 'm-06.png')], tint.real, o('real', '03-celular.jpg'));
  },
  async von() {
    await raw(p('von', 'd-00-intro.png'), o('von', '01-capa.jpg'));
    await raw(p('von', 'd-10-acronos.png'), o('von', '02-sala.jpg'));
    // 03-passeio (vídeo): gravação de tela do Lucas, 11 s a 25,5 s, crop=2940:1562:406:0, 1600 px, crf 29
    await raw(p('von', 'd-11-caso.png'), o('von', '04-caso.jpg'));
    await raw(p('von', 'd-03-catalogo.png'), o('von', '05-catalogo.jpg'));
    await phones([p('von', 'm-00-intro.png'), p('von', 'm-01-mundo.png')], tint.von, o('von', '06-celular.jpg'), { gap: 140 });
  },
};

// node compose.mjs            monta todas (precisa das capturas de todas em out/)
// node compose.mjs neth real  monta só essas
const only = process.argv.slice(2);
for (const [slug, job] of Object.entries(jobs)) if (!only.length || only.includes(slug)) await job();

console.log('ok');
