/** @jsxImportSource preact */
import { useEffect, useRef, useState } from 'preact/hooks';

interface Counter {
  target: number;
  unit?: string;
  label: string;
}
interface Props {
  counters: Counter[];
}

/**
 * Counters — an INTERACTIVE ISLAND ("animated counter on scroll" INP target).
 *
 * Uses IntersectionObserver to count up only when the block enters the
 * viewport. `client:visible` means the JS isn't fetched until then.
 */
export default function Counters({ counters }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const [values, setValues] = useState(counters.map(() => 0));

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        if (!entries[0].isIntersecting) return;
        obs.disconnect();
        const start = performance.now();
        const dur = 1200;
        const tick = (now: number) => {
          const p = Math.min((now - start) / dur, 1);
          setValues(counters.map((c) => Math.round(c.target * p)));
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      },
      { threshold: 0.3 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <div class="four-col" style={{ marginTop: '32px' }} ref={ref}>
      {counters.map((c, i) => (
        <div class="counter-block" key={c.label}>
          <div class="counter-num">
            {values[i]}
            {c.unit && <span class="counter-unit">{c.unit}</span>}
          </div>
          <div class="counter-label">{c.label}</div>
        </div>
      ))}
    </div>
  );
}
