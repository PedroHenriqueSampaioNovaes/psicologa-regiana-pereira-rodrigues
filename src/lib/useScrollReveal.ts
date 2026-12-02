import { useEffect } from 'react';

/** Atrasos curtos e não uniformes (ms) para itens que entram juntos. */
const STAGGER = [0, 60, 110, 150, 180, 200];

/**
 * Revela, uma única vez, os elementos com `data-reveal` ao entrarem na tela.
 * Itens que entram no mesmo instante (ex.: três cards lado a lado) sobem em
 * cascata. O visual fica todo em CSS (index.css); aqui só marcamos o estado.
 */
export function useScrollReveal() {
  useEffect(() => {
    const targets = document.querySelectorAll<HTMLElement>('[data-reveal]');

    if (typeof IntersectionObserver === 'undefined') {
      targets.forEach((el) => el.setAttribute('data-revealed', ''));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        // Só os que entram agora, na ordem visual (de cima para baixo, esq. para dir.)
        const entering = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) =>
              a.boundingClientRect.top - b.boundingClientRect.top ||
              a.boundingClientRect.left - b.boundingClientRect.left,
          );

        entering.forEach((entry, index) => {
          const el = entry.target as HTMLElement;
          el.style.setProperty(
            '--reveal-delay',
            `${STAGGER[Math.min(index, STAGGER.length - 1)]}ms`,
          );
          el.setAttribute('data-revealed', '');
          observer.unobserve(el);
        });
      },
      // Espera o elemento subir um pouco da borda para o movimento ser visto
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
    );

    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
}
