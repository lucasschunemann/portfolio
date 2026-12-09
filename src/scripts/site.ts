// Comportamentos pequenos. Rodam a cada página, inclusive depois das View Transitions.
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import { mailto, whatsapp } from '../data/contato';
import { tilt } from './motion';

/**
 * Rolagem suave na roda do mouse e nos links para seções. No toque, vale a rolagem do aparelho.
 * Com movimento reduzido não é criada, e tudo volta ao comportamento do navegador.
 */
let lenis: Lenis | null = null;
function smooth() {
  lenis?.destroy();
  lenis = matchMedia('(prefers-reduced-motion: reduce)').matches ? null : new Lenis({ lerp: 0.09, autoRaf: true });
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
 * Na parede, a imagem acompanha o cursor dentro da moldura e volta ao centro quando ele sai.
 * Só com mouse e sem movimento reduzido. No clique ela volta ao centro, para a capa viajar inteira até o caso.
 */
function follow() {
  if (!matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)').matches) return;
  document.querySelectorAll<HTMLAnchorElement>('a.work').forEach((a) => {
    const frame = a.querySelector<HTMLElement>('.work__frame');
    if (!frame) return;
    let raf = 0;
    const set = (x: number, y: number) => {
      frame.style.setProperty('--tx', `${x.toFixed(1)}px`);
      frame.style.setProperty('--ty', `${y.toFixed(1)}px`);
    };
    a.onpointermove = (e) => {
      if (e.pointerType !== 'mouse') return;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const b = frame.getBoundingClientRect();
        set(...tilt(e.clientX - b.left, e.clientY - b.top, b.width, b.height, 14));
      });
    };
    a.onpointerleave = () => {
      cancelAnimationFrame(raf);
      set(0, 0);
    };
    a.onclick = () => {
      cancelAnimationFrame(raf);
      frame.classList.add('work__frame--still');
      set(0, 0);
    };
  });
}

document.addEventListener('astro:page-load', () => {
  smooth();
  follow();
  clips();
  budget();
  copy();
  toTop();
});
