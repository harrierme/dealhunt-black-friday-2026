// filters.js — search, filter and sort state for the deal list.
// One job: turn the raw deal list + a state object into the visible list.
// The state can come from the controls on the page or from the URL query
// string (?cat=Tech&store=Best+Buy&q=Sony&sort=saving&min=50&signal=low),
// so a filtered view is a shareable link.

import { DEALS, discountPct, saving } from './deals.js';
import { signalRank } from './signals.js';

export const SORTS = {
  discount: { label: 'Best discount %', apply: (a, b) => discountPct(b) - discountPct(a) || saving(b) - saving(a) },
  saving: { label: 'Biggest $ saving', apply: (a, b) => saving(b) - saving(a) || discountPct(b) - discountPct(a) },
  price: { label: 'Lowest price', apply: (a, b) => a.sale - b.sale },
  score: { label: 'Best deal first', apply: (a, b) => signalRank(a.signal) - signalRank(b.signal) || discountPct(b) - discountPct(a) },
  az: { label: 'A–Z', apply: (a, b) => a.name.localeCompare(b.name) },
};

export function defaultState() {
  return { q: '', cat: 'All', store: 'All', min: 0, signal: 'All', sort: 'discount' };
}

export function stateFromQuery(search) {
  const s = defaultState();
  const p = new URLSearchParams(search);
  if (p.get('q')) s.q = p.get('q');
  if (p.get('cat')) s.cat = p.get('cat');
  if (p.get('store')) s.store = p.get('store');
  if (p.get('min')) s.min = Number(p.get('min')) || 0;
  if (p.get('signal')) s.signal = p.get('signal');
  if (p.get('sort') && SORTS[p.get('sort')]) s.sort = p.get('sort');
  return s;
}

export function applyFilters(state) {
  const q = state.q.trim().toLowerCase();
  const list = DEALS.filter((d) => {
    if (state.cat !== 'All' && d.cat !== state.cat) return false;
    if (state.store !== 'All' && d.store !== state.store) return false;
    if (state.min > 0 && discountPct(d) < state.min) return false;
    if (state.signal === 'low' && d.signal !== 'TRUE LOW') return false;
    if (q) {
      const hay = (d.name + ' ' + d.store + ' ' + d.cat).toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });
  const sort = SORTS[state.sort] || SORTS.discount;
  return list.slice().sort(sort.apply);
}

export function bestOfDay() {
  // The three strongest deals: a true low headliner, the biggest $ saving,
  // and the deepest cut under $100.
  return ['airpods-pro-3', 'hisense-98-qd5', 'beats-studio-pro']
    .map((id) => DEALS.find((d) => d.id === id))
    .filter(Boolean);
}

export function compareGroup(group) {
  return DEALS.filter((d) => d.group === group);
}
