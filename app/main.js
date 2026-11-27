// Japan in Numbers: a hash-routed single-page statistics site.
// The figures are in data.js, the charts in charts.js, the pages
// in views.js; the site needs no network.
//
//   #/               overview
//   #/population     census trend, age structure, households
//   #/vital          births, deaths, life expectancy
//   #/economy        unemployment and consumer prices
//   #/prefectures    the ten most populous prefectures
//
// window.__shotReady is false while a page renders and true once
// it is on screen, so a screenshot script knows when to capture.

import { overview, population, populationWithEstimate, vital, economy, prefectures, missing } from './views.js';
import { censusPopulation } from './data.js';
import { barChart } from './charts.js';

const app = document.getElementById('app');
const millions = (n) => (n / 1e6).toFixed(1) + 'M';

const routes = {
  '/': ['Overview', overview],
  '/population': ['Population', population],
  '/vital': ['Births & life expectancy', vital],
  '/economy': ['Work & prices', economy],
  '/prefectures': ['Prefectures', prefectures],
};

function render() {
  window.__shotReady = false;
  const path = location.hash.replace(/^#/, '') || '/';
  const route = routes[path];
  document.title = `${route ? route[0] : 'Not found'} | Japan in Numbers`;
  app.innerHTML = route ? route[1]() : missing();
  for (const a of document.querySelectorAll('nav a')) {
    a.classList.toggle('on', a.getAttribute('href') === `#${path}`);
  }
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

// Working controls, wired once: the population page's estimate
// toggle re-draws its chart, and the prefectures filter narrows
// the table as you type.
app.addEventListener('change', (e) => {
  if (e.target.id === 'pop-est') {
    const host = document.getElementById('pop-chart');
    if (!host) return;
    host.innerHTML = e.target.checked
      ? populationWithEstimate()
      : barChart(censusPopulation.map((d) => ({ label: String(d.year), value: d.people })), { fmtValue: millions });
  }
});
app.addEventListener('input', (e) => {
  if (e.target.id === 'pref-filter') {
    const q = e.target.value.trim().toLowerCase();
    for (const tr of document.querySelectorAll('#pref-table tbody tr')) {
      tr.style.display = tr.dataset.name.includes(q) ? '' : 'none';
    }
  }
});

window.addEventListener('hashchange', render);
render();
