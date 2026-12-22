/**
 * Pestañas que solo se activan cuando el contenido no cabe en pantalla
 * (el funcional pide resolverlo con pestañas o carrusel, nunca con scroll).
 *
 * Marcado esperado:
 *   <div data-tabs data-tabs-media="(max-width: 899px)">
 *     <div data-tabs-list hidden><button type="button" data-tab>…</button>…</div>
 *     <div data-tab-panel>…</div>…
 *   </div>
 * Si la media query no se cumple, se ven todos los paneles y las pestañas se ocultan.
 */
let uid = 0;

export function initTabs(container: HTMLElement): void {
  const list = container.querySelector<HTMLElement>('[data-tabs-list]');
  if (!list) return;
  const tabs = Array.from(list.querySelectorAll<HTMLButtonElement>('[data-tab]'));
  const panels = Array.from(container.querySelectorAll<HTMLElement>('[data-tab-panel]'));
  const mq = matchMedia(container.dataset.tabsMedia ?? 'all');
  const id = `tabs-${++uid}`;
  let active = 0;

  list.setAttribute('role', 'tablist');
  tabs.forEach((tab, i) => {
    tab.id ||= `${id}-tab-${i}`;
    panels[i].id ||= `${id}-panel-${i}`;
    tab.setAttribute('role', 'tab');
    tab.setAttribute('aria-controls', panels[i].id);
  });

  const render = () => {
    const on = mq.matches;
    container.classList.toggle('tabs--on', on);
    list.hidden = !on;
    tabs.forEach((tab, i) => {
      tab.setAttribute('aria-selected', String(i === active));
      tab.tabIndex = i === active ? 0 : -1;
    });
    panels.forEach((panel, i) => {
      if (on) {
        panel.setAttribute('role', 'tabpanel');
        panel.setAttribute('aria-labelledby', tabs[i].id);
        panel.hidden = i !== active;
      } else {
        panel.removeAttribute('role');
        panel.removeAttribute('aria-labelledby');
        panel.hidden = false;
      }
    });
  };

  const select = (i: number, focus = false) => {
    active = (i + tabs.length) % tabs.length;
    render();
    if (focus) tabs[active].focus();
  };

  tabs.forEach((tab, i) => tab.addEventListener('click', () => select(i)));

  // Teclado según el patrón de pestañas de WAI-ARIA: flechas izquierda/derecha, Inicio y Fin
  list.addEventListener('keydown', (e) => {
    const keys: Record<string, number> = {
      ArrowRight: active + 1,
      ArrowLeft: active - 1,
      Home: 0,
      End: tabs.length - 1,
    };
    if (e.key in keys) {
      e.preventDefault();
      select(keys[e.key], true);
    }
  });

  mq.addEventListener('change', render);
  render();
}
