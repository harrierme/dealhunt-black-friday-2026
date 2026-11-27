// render.js — turns deals into HTML: cards, the Best of the Day strip,
// the same-product comparison banner, and the result count.
// Every card shows the same seven facts: product, store, sale price,
// usual price (struck through), discount %, store link, and check time
// with its named source — nothing is rendered without them.

import { CHECKED, DEALS, discountPct, money, saving } from './deals.js';
import { signalMeta } from './signals.js';
import { SORTS, applyFilters, bestOfDay, compareGroup } from './filters.js';

function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

export function cardHTML(d) {
  const pct = discountPct(d);
  const meta = signalMeta(d.signal);
  return `<article class="card">
    <div class="card-top"><span class="store">${esc(d.store)}</span><span class="cat">${esc(d.cat)}</span></div>
    <h3 class="card-name"><a href="#/deal/${d.id}">${esc(d.name)}</a></h3>
    <p class="card-price"><span class="sale">${money(d.sale)}</span> <s class="usual">${money(d.usual)}</s> <span class="pct">−${pct}%</span> <span class="card-save">save ${money(saving(d))}</span></p>
    <p class="card-signal"><span class="badge ${meta.cls}">${meta.label} · ${meta.tag}</span></p>
    <p class="card-evidence">${esc(d.evidence)}</p>
    ${d.note ? `<p class="card-note">${esc(d.note)}</p>` : ''}
    <p class="card-checked">Checked ${CHECKED} · Source: ${esc(d.source)}</p>
    <a class="card-link" href="${esc(d.url)}" target="_blank" rel="noopener">View at ${esc(d.store)} →</a>
  </article>`;
}

function bestCardHTML(d) {
  const pct = discountPct(d);
  const meta = signalMeta(d.signal);
  return `<a class="best-card" href="#/deal/${d.id}">
    <span class="badge ${meta.cls}">${meta.label}</span>
    <span class="best-name">${esc(d.name)}</span>
    <span class="best-price">${money(d.sale)} <s>${money(d.usual)}</s> <b>−${pct}%</b></span>
    <span class="best-store">${esc(d.store)} · save ${money(saving(d))}</span>
  </a>`;
}

export function renderBestOfDay(el) {
  el.innerHTML = bestOfDay().map(bestCardHTML).join('');
}

export function renderCompare(el) {
  const pair = compareGroup('macbook-air-m5');
  if (pair.length < 2) { el.innerHTML = ''; return; }
  const amz = pair.find((d) => d.store === 'Amazon');
  const bb = pair.find((d) => d.store === 'Best Buy');
  const gap = Math.round((bb.sale - amz.sale) * 100) / 100;
  el.innerHTML = `<p class="compare-line"><strong>Same laptop, two stores:</strong> MacBook Air M5 (13-inch, 16GB/512GB) —
    <a href="#/deal/${amz.id}">Amazon ${money(amz.sale)}</a> vs
    <a href="#/deal/${bb.id}">Best Buy ${money(bb.sale)}</a> —
    <strong>save ${money(gap)} at Amazon</strong>. Usual price ${money(amz.usual)} at both.</p>`;
}

export function renderGrid(el, countEl, state) {
  const list = applyFilters(state);
  el.innerHTML = list.length
    ? list.map(cardHTML).join('')
    : '<p class="empty">No deals match those filters. Clear the search or pick another category.</p>';
  countEl.textContent = `Showing ${list.length} of ${DEALS.length} deals`;
  const note = document.getElementById('sort-note');
  if (note) note.textContent = `— sorted by ${(SORTS[state.sort] || SORTS.discount).label}`;
  return list.length;
}

export function renderCounts(el) {
  const low = DEALS.filter((d) => d.signal === 'TRUE LOW').length;
  const best = Math.max(...DEALS.map(discountPct));
  el.textContent = `${DEALS.length} deals · ${low} true lows · biggest cut −${best}% · checked ${CHECKED}`;
}
