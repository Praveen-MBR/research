/** @jsxImportSource preact */
import { useState } from 'preact/hooks';

interface Filter {
  label: string;
  value: string;
}
interface Props {
  filters: Filter[];
  /** id of the static container whose [data-cat] children get filtered */
  targetId: string;
}

/**
 * CategoryFilter — an INTERACTIVE ISLAND (the "INP target" in the research).
 *
 * Reused by the Experiences page and the Gallery page. The cards/cells being
 * filtered stay as STATIC HTML in the page; this island only renders the
 * filter buttons and toggles the `display` of items by their data-cat.
 */
export default function CategoryFilter({ filters, targetId }: Props) {
  const [active, setActive] = useState(filters[0]?.value ?? 'all');

  const apply = (value: string) => {
    setActive(value);
    const container = document.getElementById(targetId);
    if (!container) return;
    container.querySelectorAll<HTMLElement>('[data-cat]').forEach((el) => {
      el.style.display = value === 'all' || el.dataset.cat === value ? '' : 'none';
    });
  };

  return (
    <div class="filter-bar">
      {filters.map((f) => (
        <button
          key={f.value}
          class={`filter-btn${active === f.value ? ' active' : ''}`}
          onClick={() => apply(f.value)}
        >
          {f.label}
        </button>
      ))}
    </div>
  );
}
