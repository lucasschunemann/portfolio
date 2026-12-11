// Dois idiomas: pt-BR na raiz, inglês em /en/. Rotas, textos fixos de interface e o conteúdo de cada idioma.
// O conteúdo em inglês mora em src/data/site.en.ts; os textos fixos, aqui em `ui`.
import * as pt from './data/site';
import * as en from './data/site.en';
import { budgets, mailto, whatsapp } from './data/contato';
import type { Figure, Project } from './data/site';

export type Lang = 'pt' | 'en';
export const langs: Lang[] = ['pt', 'en'];
export const htmlLang: Record<Lang, string> = { pt: 'pt-BR', en: 'en' };
export const ogLocale: Record<Lang, string> = { pt: 'pt_BR', en: 'en_US' };

export const langOf = (pathname: string): Lang => (/^\/en(\/|$)/.test(pathname) ? 'en' : 'pt');

/** Caminho em português ("/obras/neth/", "/#obras") para o idioma pedido. */
export function href(lang: Lang, path: string): string {
  if (lang === 'pt') return path;
  return '/en' + path.replace(/^\/obras\//, '/work/').replace(/^\/artigos\//, '/writing/');
}

/** A mesma página no outro idioma. Caminho desconhecido (404) leva à home. */
export function altPath(pathname: string): string {
  const p = pathname.endsWith('/') ? pathname : pathname + '/';
  if (langOf(p) === 'en') {
    const rest = p.replace(/^\/en/, '');
    if (rest === '/') return '/';
    if (/^\/(work|writing)\//.test(rest)) return rest.replace(/^\/work\//, '/obras/').replace(/^\/writing\//, '/artigos/');
    return '/';
  }
  if (p === '/' || /^\/(obras|artigos)\//.test(p)) return href('en', p);
  return '/en/';
}

export const ui = {
  pt: {
    title: 'product designer em Blumenau',
    skip: 'Pular para o conteúdo',
    nav: { obras: 'Projetos', servicos: 'Serviços', sobre: 'Sobre', textos: 'Textos', contato: 'Contato', main: 'Principal' },
    logo: 'Lucas Schünemann, início',
    switchTo: { label: 'EN', title: 'Read in English' },
    foot: {
      top: 'Topo',
    },
    home: {
      /** uma linha por item: a quebra faz parte do desenho da abertura */
      lead: ['Desenho produtos', 'digitais e sites', 'que as pessoas', 'entendem', 'de primeira.'],
      backdrop: 'Lucas numa rua de Kyoto ao anoitecer, com lanternas acesas nas casas de madeira',
      leadMute:
        'Sou Lucas, product designer em Blumenau. Trabalho com startups, empresas de software e negócios locais, da pesquisa até a interface pronta para desenvolver ou o site no ar.',
      start: 'Falar sobre um projeto',
      seeWork: 'Ver projetos',
      clients: 'Com quem já trabalhei',
      wall: 'Projetos',
      more: 'Outros projetos',
      services: 'Serviços',
      from: 'A partir de',
      see: 'Veja',
      and: 'e',
      process: 'Como funciona',
      about: 'Sobre',
      linkedin: 'Ver experiência no LinkedIn',
      portraits: [
        'Lucas Schünemann sorrindo, encostado num guarda-corpo à beira de um rio',
        'Lucas de boné, encostado num poste em Kyoto ao anoitecer, com casas de madeira e luz quente ao fundo',
      ],
      texts: 'Textos',
      allTexts: 'Todos os textos',
      contactLead: 'Conte sobre o\u00a0seu\u00a0projeto',
      contactMute:
        'Escreva em poucas linhas o que você precisa, em que ponto está, o prazo e quanto pretende investir. Eu respondo com os próximos passos.',
      budget: 'Orçamento previsto',
      email: 'Escrever um e-mail',
      wa: 'Chamar no WhatsApp',
      copy: 'Copiar e-mail',
      copied: 'E-mail copiado',
      copyFail: 'Não deu, copie à mão',
    },
    room: {
      crumb: 'Projetos',
      live: 'Ver o site no ar',
      liveGallery: 'Ver a galeria no ar',
      meta: ['Quando', 'Cliente', 'Setor', 'Serviço', 'Papel', 'Duração', 'Ferramentas'],
      noCover: 'Diagrama do motor de créditos. Produto em desenvolvimento; as telas não são públicas.',
      challenge: 'Desafio',
      decisions: 'Decisões',
      process: 'Processo',
      system: 'Design system',
      result: 'Resultado',
      quote: 'Depoimento',
      translated: 'Traduzido do português',
      retro: 'Hoje eu faria diferente',
      prev: 'Projeto anterior',
      next: 'Próximo projeto',
      ctaPersonal: 'Precisa de um site para a sua marca?',
      cta: { ds: 'Precisa de um design system?', site: 'Precisa de um site assim?', product: 'Tem um produto para desenhar?' },
      ctaMute: 'Conte o que você precisa e eu respondo com os próximos passos.',
      mailSubject: (name: string) => `Projeto parecido com ${name}`,
      pager: 'Outros projetos',
    },
    texts: {
      title: 'Textos',
      description: 'Textos de Lucas Schünemann sobre design, produto e processo criativo.',
      head: 'Notas sobre design, produto e processo.',
      back: 'Textos',
      read: 'min de leitura',
      next: 'Próximo texto',
      nextAria: 'Próximo texto',
    },
    diagram: {
      aria: 'Diagrama: PIS, COFINS, ICMS e ISS convergem em CBS e IBS no motor de créditos do Acompanha. As telas do produto não são públicas.',
      title: 'Motor de créditos',
      sub: 'Simulação da Reforma Tributária, editável na própria tela',
    },
    months: ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'],
  },
  en: {
    title: 'product designer in Blumenau, Brazil',
    skip: 'Skip to content',
    nav: { obras: 'Work', servicos: 'Services', sobre: 'About', textos: 'Writing', contato: 'Contact', main: 'Main' },
    logo: 'Lucas Schünemann, home',
    switchTo: { label: 'PT', title: 'Ler em português' },
    foot: {
      top: 'Top',
    },
    home: {
      lead: ['I design digital', 'products and sites', 'that people', 'understand', 'the first time.'],
      backdrop: 'Lucas on a street in Kyoto at dusk, with lanterns lit in the wooden houses',
      leadMute:
        "I'm Lucas, a product designer in Blumenau, Brazil. I work with startups, software companies and local businesses, from research to an interface ready to build or a live website.",
      start: 'Discuss a project',
      seeWork: 'See the work',
      clients: "Who I've worked with",
      wall: 'Work',
      more: 'More projects',
      services: 'Services',
      from: 'From',
      see: 'See',
      and: 'and',
      process: 'How it works',
      about: 'About',
      linkedin: 'See my experience on LinkedIn',
      portraits: [
        'Lucas Schünemann smiling, leaning on a railing by a river',
        'Lucas in a cap, leaning on a post in Kyoto at dusk, with wooden houses and warm light behind him',
      ],
      texts: 'Writing',
      allTexts: 'All articles',
      contactLead: 'Tell me about your\u00a0project',
      contactMute:
        'A few lines are enough: what you need, where it stands, the timeline and how much you plan to invest. I reply with the next steps.',
      budget: 'Expected budget',
      email: 'Write an email',
      wa: 'Message on WhatsApp',
      copy: 'Copy email',
      copied: 'Email copied',
      copyFail: "Couldn't copy, please copy it by hand",
    },
    room: {
      crumb: 'Work',
      live: 'See the live site',
      liveGallery: 'See the live gallery',
      meta: ['When', 'Client', 'Industry', 'Service', 'Role', 'Duration', 'Tools'],
      noCover: 'Diagram of the credit engine. The product is in development; the screens are not public.',
      challenge: 'Challenge',
      decisions: 'Decisions',
      process: 'Process',
      system: 'Design system',
      result: 'Result',
      quote: 'Testimonial',
      translated: 'Translated from Portuguese',
      retro: 'What I would do differently today',
      prev: 'Previous project',
      next: 'Next project',
      ctaPersonal: 'Need a website for your brand?',
      cta: { ds: 'Need a design system?', site: 'Need a website like this?', product: 'Have a product to design?' },
      ctaMute: 'Tell me what you need and I will reply with the next steps.',
      mailSubject: (name: string) => `Project similar to ${name}`,
      pager: 'More work',
    },
    texts: {
      title: 'Writing',
      description: 'Articles by Lucas Schünemann on design, product and the creative process.',
      head: 'Notes on design, product and process.',
      back: 'Writing',
      read: 'min read',
      next: 'Next article',
      nextAria: 'Next article',
    },
    diagram: {
      aria: "Diagram: PIS, COFINS, ICMS and ISS converge into CBS and IBS in Acompanha's credit engine. The product screens are not public.",
      title: 'Credit engine',
      sub: 'Tax reform simulation, editable on the screen itself',
    },
    months: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
  },
} as const;

/* ------------------------------------------------------------- conteúdo */

/** Tipo de chamada no fim da obra. Vem do projeto em português, que é a fonte. */
export type Kind = 'personal' | 'ds' | 'site' | 'product';
export type LocalProject = Project & { kind: Kind };

const kindOf = (p: Project): Kind =>
  p.type === 'Projeto pessoal' ? 'personal' : p.service === 'Design system' ? 'ds' : p.type === 'Web' ? 'site' : 'product';

function need<T>(v: T | undefined, where: string): T {
  if (v === undefined) throw new Error(`Falta a tradução: ${where}`);
  return v;
}

/** Junta a estrutura do projeto (imagens, layout, links) com o texto em inglês, conferindo que nada ficou de fora. */
function localize(p: Project): Project {
  const t = need(en.projects[p.slug], p.slug);
  const at = (k: string) => `${p.slug}.${k}`;
  if (t.decisions.length !== p.decisions.length) throw new Error(`Número de decisões diferente: ${p.slug}`);
  if (t.images.length !== p.images.length) throw new Error(`Número de legendas diferente: ${p.slug}`);
  if ((t.system?.length ?? 0) !== (p.system?.length ?? 0)) throw new Error(`Número de legendas do design system diferente: ${p.slug}`);
  const cap = (f: Figure | undefined, c: string | undefined, k: string): Figure | undefined =>
    f && { ...f, caption: need(c, at(k)) };
  return {
    ...p,
    when: t.when,
    type: t.type,
    service: t.service,
    client: t.client ?? p.client,
    industry: t.industry,
    tools: t.tools,
    role: p.role && need(t.role, at('role')),
    duration: p.duration && need(t.duration, at('duration')),
    summary: t.summary,
    challenge: t.challenge,
    decisions: p.decisions.map((d, i) => ({
      ...d,
      title: t.decisions[i].title,
      text: t.decisions[i].text,
      fig: cap(d.fig, t.decisions[i].caption, `decisions[${i}].caption`),
    })),
    process: p.process && {
      ...p.process,
      text: need(t.process?.text, at('process')),
      figs: p.process.figs?.map((f, i) => cap(f, t.process?.captions?.[i], `process.captions[${i}]`)!),
    },
    system: p.system?.map((f, i) => cap(f, t.system?.[i], `system[${i}]`)!),
    result: p.result && need(t.result, at('result')),
    retro: p.retro && need(t.retro, at('retro')),
    // o depoimento fica como foi dito; a tradução vai ao lado, marcada
    quote: p.quote && { ...p.quote, role: t.quote?.role ?? p.quote.role, translation: t.quote?.text },
    images: p.images.map((f, i) => ({ ...f, caption: t.images[i] })),
  };
}

const enProjects = pt.projects.map(localize);

/**
 * Obras escondidas por enquanto: somem da home, dos serviços e das páginas, mas o conteúdo fica em site.ts.
 * Acompanha e Acerta (10/12/2026): o Lucas está refazendo os dois casos. Para voltar, tire o slug daqui.
 */
const hidden = new Set(['acompanha', 'acerta']);

export function content(lang: Lang) {
  const E = lang === 'en';
  return {
    site: E ? { ...pt.site, ...en.site } : pt.site,
    clients: pt.clients,
    services: pt.services
      .map((s, i) => (E ? { ...s, ...en.services[i] } : s))
      .map((s) => ({ ...s, refs: s.refs.filter((r) => !hidden.has(r)) })),
    process: E ? en.process : pt.process,
    bio: E ? en.bio : pt.bio,
    facts: E ? en.facts : pt.facts,
    projects: ((E ? enProjects : pt.projects).map((p, i) => ({ ...p, kind: kindOf(pt.projects[i]) })) as LocalProject[]).filter(
      (p) => !hidden.has(p.slug),
    ),
    budgets: budgets[lang],
    mailto: (subject?: string, budget?: string) => mailto(subject, budget, lang),
    whatsapp: (budget?: string) => whatsapp(budget, lang),
  };
}
