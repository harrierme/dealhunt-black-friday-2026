// main.js — boots DealHunt: wires the search box, category chips, store /
// discount / signal / sort selects, renders the list, and routes
// #/deal/<id> to the detail view. No network request is ever made here:
// the deals are local data, and every link out is a plain <a href>.

import { CATEGORIES, STORES, DEALS } from './deals.js';
import { SORTS, applyFilters, defaultState, stateFromQuery } from './filters.js';
import { renderBestOfDay, renderCompare, renderCounts, renderGrid } from './render.js';
import { renderDetail } from './detail.js';

const $ = (id) => document.getElementById(id);

const state = stateFromQuery(location.search);

function syncControls() {
  $('q').value = state.q;
  $('store').value = state.store;
  $('min').value = String(state.min);
  $('signal').value = state.signal;
  $('sort').value = state.sort;
  document.querySelectorAll('#cats .chip').forEach((chip) => {
    chip.classList.toggle('active', chip.dataset.cat === state.cat);
    chip.setAttribute('aria-pressed', chip.dataset.cat === state.cat ? 'true' : 'false');
  });
}

function filtersActive() {
  return state.q.trim() !== '' || state.cat !== 'All' || state.store !== 'All' || state.min > 0 || state.signal !== 'All';
}

function renderAll() {
  // The Best of the day strip is curation, not part of the filtered list:
  // hide it (and the compare banner beside it) while a filter or search
  // is active, so a filtered view cannot be misread as unfiltered.
  const sec = $('best-section');
  if (sec) sec.hidden = filtersActive();
  renderBestOfDay($('best'));
  renderCompare($('compare'));
  renderCounts($('tally'));
  renderGrid($('grid'), $('count'), state);
}

function route() {
  const m = location.hash.match(/^#\/deal\/([\w-]+)$/);
  const detailView = $('detail-view');
  const listView = $('list-view');
  if (m) {
    renderDetail(detailView, m[1]);
    detailView.hidden = false;
    listView.hidden = true;
    document.title = 'DealHunt — deal detail';
    window.scrollTo(0, 0);
  } else {
    detailView.hidden = true;
    listView.hidden = false;
    document.title = 'DealHunt — 45 real Black Friday deals, checked today';
  }
}

function buildChips() {
  const wrap = $('cats');
  ['All', ...CATEGORIES].forEach((cat) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'chip';
    b.dataset.cat = cat;
    b.textContent = cat === 'All' ? `All (${DEALS.length})` : cat;
    b.addEventListener('click', () => {
      state.cat = cat;
      syncControls();
      renderAll();
    });
    wrap.appendChild(b);
  });
}

function buildStoreOptions() {
  const sel = $('store');
  STORES.forEach((s) => {
    const o = document.createElement('option');
    o.value = s;
    o.textContent = s;
    sel.appendChild(o);
  });
}

function buildSortOptions() {
  const sel = $('sort');
  Object.entries(SORTS).forEach(([key, s]) => {
    const o = document.createElement('option');
    o.value = key;
    o.textContent = s.label;
    sel.appendChild(o);
  });
}

function bindControls() {
  $('q').addEventListener('input', (e) => {
    state.q = e.target.value;
    renderAll();
  });
  $('store').addEventListener('change', (e) => {
    state.store = e.target.value;
    renderAll();
  });
  $('min').addEventListener('change', (e) => {
    state.min = Number(e.target.value) || 0;
    renderAll();
  });
  $('signal').addEventListener('change', (e) => {
    state.signal = e.target.value;
    renderAll();
  });
  $('sort').addEventListener('change', (e) => {
    state.sort = e.target.value;
    renderAll();
  });
}

buildChips();
buildStoreOptions();
buildSortOptions();
bindControls();
syncControls();
renderAll();
route();
window.addEventListener('hashchange', route);
