// Comportamentos pequenos. Rodam a cada página, inclusive depois das View Transitions.
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import { mailto, whatsapp } from '../data/contato';
import { glassClip, nearest, sheetTint } from './motion';

/**
 * Rolagem suave na roda do mouse e nos links para seções. No toque, vale a rolagem do aparelho.
 * Com movimento reduzido não é criada, e tudo volta ao comportamento do navegador.
 */
let lenis: Lenis | null = null;
function smooth() {
  lenis?.destroy();
  lenis = matchMedia('(prefers-reduced-motion: reduce)').matches ? null : new Lenis({ lerp: 0.07, autoRaf: true });
}
document.addEventListener('astro:before-swap', () => {
  lenis?.destroy();
  lenis = null;
});
// na captura, para chegar antes do roteador do Astro, que pularia direto para a seção
document.addEventListener(
  'click',
  (e) => {
    if (!lenis || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const a = (e.target as Element).closest?.<HTMLAnchorElement>('a[href*="#"]');
    if (!a || a.target === '_blank' || a.origin !== location.origin || a.pathname !== location.pathname) return;
    const to = a.hash.length > 1 && document.getElementById(decodeURIComponent(a.hash.slice(1)));
    if (!to) return;
    e.preventDefault();
    history.replaceState(history.state, '', a.hash);
    // se o navegador acabou de rolar por conta própria (foco no menu fixo), a Lenis ainda não sabe: a diferença entra na conta
    lenis.scrollTo(to, { duration: 1.2, offset: window.scrollY - lenis.animatedScroll });
    // quem navega pelo teclado continua a partir da seção
    to.tabIndex = -1;
    to.focus({ preventScroll: true });
  },
  true,
);

/** Vídeos das obras tocam só enquanto estão na tela. Com movimento reduzido, ficam parados, com controles. */
let clipIo: IntersectionObserver | null = null;
function clips() {
  clipIo?.disconnect();
  const vids = document.querySelectorAll<HTMLVideoElement>('video[data-clip]');
  if (!vids.length) return;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
    vids.forEach((v) => (v.controls = true));
    return;
  }
  clipIo = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        const v = e.target as HTMLVideoElement;
        // se o navegador bloquear o autoplay (economia de bateria, por exemplo), o play fica com quem visita
        if (e.isIntersecting) v.play().catch(() => (v.controls = document.visibilityState === 'visible'));
        else v.pause();
      }
    },
    { threshold: 0.25 },
  );
  vids.forEach((v) => clipIo!.observe(v));
}

/** A faixa de orçamento escolhida no contato vai junto no e-mail e no WhatsApp. */
function budget() {
  const box = document.querySelector<HTMLFieldSetElement>('[data-budget]');
  const mail = document.querySelector<HTMLAnchorElement>('[data-mail]');
  const wa = document.querySelector<HTMLAnchorElement>('[data-wa]');
  if (!box) return;
  box.onchange = (e) => {
    const value = (e.target as HTMLInputElement).value;
    const lang = document.documentElement.lang.startsWith('en') ? 'en' : 'pt';
    if (mail) mail.href = mailto(undefined, value, lang);
    if (wa) wa.href = whatsapp(value, lang);
  };
}

function copy() {
  document.querySelectorAll<HTMLButtonElement>('[data-copy]').forEach((btn) => {
    btn.onclick = async () => {
      const original = btn.textContent;
      try {
        await navigator.clipboard.writeText(btn.dataset.copy!);
        btn.textContent = btn.dataset.copyLabel ?? 'copiado';
      } catch {
        btn.textContent = btn.dataset.copyFail ?? 'Não deu, copie à mão';
      }
      setTimeout(() => (btn.textContent = original), 1600);
    };
  });
}

function toTop() {
  document.querySelectorAll<HTMLAnchorElement>('[data-top]').forEach((a) => {
    a.onclick = (e) => {
      e.preventDefault();
      if (lenis) lenis.scrollTo(0, { duration: 1.2 });
      else window.scrollTo(0, 0);
    };
  });
}

/**
 * O vidro da home. A foto desfocada começa na borda da folha (--clip), a tinta escurece conforme se desce (--tint)
 * e a foto do contato aparece quando ele chega (--contact). Nas outras páginas, só o cabeçalho vira vidro (glass-on).
 * Roda no evento da Lenis, para andar junto com a rolagem suave, e no scroll nativo, no toque e com movimento reduzido.
 */
let glassOff: (() => void) | null = null;
function glass() {
  glassOff?.();
  const root = document.documentElement;
  const sheet = document.querySelector<HTMLElement>('[data-sheet]');
  const contact = document.querySelector<HTMLElement>('[data-contact]');
  const update = () => {
    const vh = innerHeight;
    if (sheet) {
      const r = sheet.getBoundingClientRect();
      root.style.setProperty('--clip', `${glassClip(r.top, vh).toFixed(1)}px`);
      root.style.setProperty('--tint', sheetTint((vh - r.top) / r.height).toFixed(3));
      root.classList.toggle('glass-on', r.top < 56);
    } else {
      root.classList.toggle('glass-on', scrollY > 8);
    }
    if (contact) {
      const t = contact.getBoundingClientRect().top;
      root.style.setProperty('--contact', Math.min(1, Math.max(0, (vh - t) / (vh / 2))).toFixed(3));
    }
  };
  update();
  addEventListener('scroll', update, { passive: true });
  addEventListener('resize', update);
  lenis?.on('scroll', update);
  glassOff = () => {
    removeEventListener('scroll', update);
    removeEventListener('resize', update);
    for (const k of ['--clip', '--tint', '--contact']) root.style.removeProperty(k);
    root.classList.remove('glass-on');
  };
}
document.addEventListener('astro:before-swap', () => glassOff?.());

/**
 * Lista de projetos da home: o nome sob o mouse ou com o foco do teclado põe a sua tela na prévia.
 * No celular (sem prévia ao lado), o nome mais perto do meio da tela fica ativo.
 */
let listOff: (() => void) | null = null;
function projectList() {
  listOff?.();
  listOff = null;
  const list = document.querySelector<HTMLElement>('[data-list]');
  if (!list) return;
  const items = [...list.querySelectorAll<HTMLAnchorElement>('.plist__item')];
  const frames = [...list.querySelectorAll<HTMLElement>('.plist__frame')];
  const sum = list.querySelector<HTMLElement>('[data-sum-out]');
  const pick = (i: number) => {
    items.forEach((a, j) => a.classList.toggle('is-on', i === j));
    frames.forEach((f) => f.classList.toggle('is-on', f.dataset.i === String(i)));
    if (sum) sum.textContent = items[i]?.dataset.sum ?? '';
  };
  items.forEach((a, i) => {
    a.onmouseenter = () => pick(i);
    a.onfocus = () => pick(i);
  });
  const phone = matchMedia('(max-width: 760px)');
  const center = () => {
    if (!phone.matches) return;
    const mids = items.map((a) => {
      const r = a.getBoundingClientRect();
      return r.top + r.height / 2;
    });
    const i = nearest(mids, innerHeight / 2);
    if (i >= 0 && !items[i].classList.contains('is-on')) pick(i);
  };
  addEventListener('scroll', center, { passive: true });
  center();
  listOff = () => removeEventListener('scroll', center);
}
document.addEventListener('astro:before-swap', () => listOff?.());

document.addEventListener('astro:page-load', () => {
  smooth();
  glass();
  projectList();
  clips();
  budget();
  copy();
  toTop();
});
