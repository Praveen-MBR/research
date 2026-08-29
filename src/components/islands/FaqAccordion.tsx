/** @jsxImportSource preact */
import { useEffect, useRef } from 'preact/hooks';

/**
 * FaqAccordion — an INTERACTIVE ISLAND.
 *
 * The questions and answers themselves live as STATIC HTML inside the page
 * (so search engines and the first paint get the full content with zero JS).
 * This tiny island only wires up the click-to-toggle behaviour. It is loaded
 * with `client:visible`, so the JS doesn't even download until the FAQ
 * scrolls into view — keeping it off the critical path.
 */
export default function FaqAccordion() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current?.parentElement;
    if (!root) return;

    const onClick = (e: Event) => {
      const btn = (e.target as HTMLElement).closest('.faq-q') as HTMLElement | null;
      if (!btn || !root.contains(btn)) return;
      const ans = btn.nextElementSibling as HTMLElement | null;
      const isOpen = btn.classList.contains('open');

      root.querySelectorAll('.faq-q.open').forEach((b) => {
        b.classList.remove('open');
        (b.nextElementSibling as HTMLElement)?.classList.remove('visible');
      });

      if (!isOpen && ans) {
        btn.classList.add('open');
        ans.classList.add('visible');
      }
    };

    root.addEventListener('click', onClick);
    return () => root.removeEventListener('click', onClick);
  }, []);

  // Renders nothing visible — it only attaches behaviour to its sibling markup.
  return <div ref={ref} style={{ display: 'none' }} aria-hidden="true" />;
}
