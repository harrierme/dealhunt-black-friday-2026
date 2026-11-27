// detail.js — the single-deal page, reached at #/deal/<id>.
// Same facts as the card, plus the full signal explanation, the condition
// or code, and — where the same product is sold at two stores — the
// side-by-side comparison. No deal page is ever empty: an unknown id
// explains itself and links back to the list.

import { CHECKED, DEALS, byId, discountPct, money, saving } from './deals.js';
import { signalMeta } from './signals.js';
import { compareGroup } from './filters.js';
import { cardHTML } from './render.js';

function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

export function detailHTML(id) {
  const d = byId(id);
  if (!d) {
    return `<div class="detail"><p class="empty">That deal is not on the list. It may have sold out or been removed.</p>
      <p><a class="back-link" href="#">← Back to all 45 deals</a></p></div>`;
  }
  const pct = discountPct(d);
  const meta = signalMeta(d.signal);
  let compare = '';
  if (d.group) {
    const pair = compareGroup(d.group).filter((x) => x.id !== d.id);
    if (pair.length) {
      const other = pair[0];
      const gap = Math.round(Math.abs(other.sale - d.sale) * 100) / 100;
      const cheaper = d.sale < other.sale ? d.store : other.store;
      compare = `<section class="detail-compare"><h3>Same product at another store</h3>
        <p>${esc(other.name)} is <strong>${money(other.sale)}</strong> at ${esc(other.store)}
        (usual ${money(other.usual)}, −${discountPct(other)}%), versus
        <strong>${money(d.sale)}</strong> here — ${esc(cheaper)} is cheaper by ${money(gap)}.</p>
        <p><a class="card-link" href="${esc(other.url)}" target="_blank" rel="noopener">View at ${esc(other.store)} →</a></p></section>`;
    }
  }
  return `<div class="detail">
    <p><a class="back-link" href="#">← Back to all deals</a></p>
    <div class="detail-top"><span class="store">${esc(d.store)}</span><span class="cat">${esc(d.cat)}</span></div>
    <h2 class="detail-name">${esc(d.name)}</h2>
    <p class="detail-price"><span class="sale">${money(d.sale)}</span> <s class="usual">${money(d.usual)}</s> <span class="pct">−${pct}%</span></p>
    <p class="detail-save">You save ${money(saving(d))} off the usual price of ${money(d.usual)}.</p>
    <p><span class="badge ${meta.cls}">${meta.label} · ${meta.tag}</span></p>
    <h3>Is it really a deal?</h3>
    <p class="detail-evidence">${esc(d.evidence)}</p>
    <p class="detail-blurb">${meta.blurb}</p>
    ${d.note ? `<h3>Condition</h3><p class="detail-note">${esc(d.note)}</p>` : ''}
    <h3>Checked</h3>
    <p class="detail-checked">Price checked ${CHECKED}. Source: ${esc(d.source)}.
    Prices move fast on Black Friday — confirm the price at the store before you pay.</p>
    ${compare}
    <p><a class="detail-buy" href="${esc(d.url)}" target="_blank" rel="noopener">View at ${esc(d.store)} →</a></p>
  </div>${relatedHTML(d)}`;
}

export function renderDetail(el, id) {
  el.innerHTML = detailHTML(id);
}

// Three more deals from the same category, biggest cuts first.
function relatedHTML(d) {
  const more = DEALS.filter((x) => x.cat === d.cat && x.id !== d.id)
    .sort((a, b) => discountPct(b) - discountPct(a))
    .slice(0, 3);
  if (!more.length) return '';
  return `<section class="related"><h2 class="section-title">More ${esc(d.cat)} deals</h2>
    <div class="grid related-grid">${more.map(cardHTML).join('')}</div></section>`;
}
