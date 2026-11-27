// The five views of Japan in Numbers. Each returns the HTML for
// <main>; charts are inline SVG from charts.js, and every figure
// is labelled with its source so the page never asks to be
// trusted blindly.

import {
  headline, censusPopulation, estimate2024, ageStructure2020, households2020,
  births, deaths, lifeExpectancy, unemployment, cpiChange, topPrefectures,
  prefectureCount, leastPrefecture,
} from './data.js';
import { barChart, lineChart, hbarChart, donut } from './charts.js';

const millions = (n) => (n / 1e6).toFixed(1) + 'M';
const full = (n) => n.toLocaleString('en-US');

function statCards() {
  return `<div class="cards">${headline.map((h) => `
    <div class="card"><div class="card-label">${h.label}</div>
    <div class="card-value">${h.value}</div><div class="card-note">${h.note}</div></div>`).join('')}
  </div>`;
}

export function overview() {
  const trend = censusPopulation.map((d) => ({ label: String(d.year), value: d.people }));
  return `
  <h1>Japan in Numbers</h1>
  <p class="lede">The essential statistics of Japan — population, births, working
  life and prices — drawn from the official publications of the Statistics Bureau
  of Japan and the Ministry of Health, Labour and Welfare. Every figure names its
  source and year.</p>
  ${statCards()}
  <h2>Population, 1970–2020</h2>
  <p>Japan's population grew for four decades, peaked at the 2010 Census, and has
  fallen at every count since. The 2024 estimate stands at 124,330,000.</p>
  ${barChart(trend, { fmtValue: millions })}
  <p class="src">Source: Population Census, Statistics Bureau of Japan.</p>
  <h2>Explore the statistics</h2>
  <div class="links">
    <a href="#/population"><strong>Population</strong><span>Census trend, age structure, households</span></a>
    <a href="#/vital"><strong>Births &amp; life expectancy</strong><span>Vital statistics and life tables</span></a>
    <a href="#/economy"><strong>Work &amp; prices</strong><span>Unemployment and consumer prices</span></a>
    <a href="#/prefectures"><strong>Prefectures</strong><span>The ten most populous of ${prefectureCount}</span></a>
  </div>`;
}

export function population() {
  const rows = ageStructure2020.map((a) => `
    <tr><td>${a.group}</td><td>${full(a.thousands * 1000)}</td><td>${a.share}%</td></tr>`).join('');
  const parts = [
    { label: '0–14', share: 11.9, color: '#7ea0e8' },
    { label: '15–64', share: 59.5, color: '#2b4acb' },
    { label: '65+', share: 28.6, color: '#c2497d' },
  ];
  return `
  <h1>Population</h1>
  <p class="lede">Japan counted 126,146,099 people at the 2020 Census. By the
  October 2024 estimate the total had fallen to 124,330,000, and 29.3% of the
  population was aged 65 or over — the highest share of any large country.</p>
  <h2>Census population, 1970–2020</h2>
  <div id="pop-chart">${barChart(censusPopulation.map((d) => ({ label: String(d.year), value: d.people })), { fmtValue: millions })}</div>
  <label class="toggle"><input type="checkbox" id="pop-est"> Include the 2024 estimate (124,330,000)</label>
  <p class="src">Source: Population Census and Oct 1, 2024 population estimate, Statistics Bureau of Japan.</p>
  <h2>Age structure, 2020</h2>
  <div class="split">
    <div>${donut(parts)}</div>
    <table><thead><tr><th>Age group</th><th>People</th><th>Share</th></tr></thead>
    <tbody>${rows}</tbody></table>
  </div>
  <p class="src">Source: 2020 Population Census, Statistics Bureau of Japan.</p>
  <h2>Households</h2>
  <p>The 2020 Census counted about ${full(households2020)} households. With the
  population shrinking and households still near their peak size in number,
  the average household has become steadily smaller — more people live alone,
  especially in the largest cities.</p>`;
}

export function populationWithEstimate() {
  const all = [...censusPopulation, estimate2024];
  return barChart(all.map((d) => ({ label: String(d.year), value: d.people })), { fmtValue: millions });
}

export function vital() {
  const deathRows = deaths.map((d) => `<tr><td>${d.year}</td><td>${full(d.count)}</td></tr>`).join('');
  return `
  <h1>Births &amp; Life Expectancy</h1>
  <p class="lede">Japan recorded 2,091,983 births in 1973, at the peak of the
  second baby boom. In 2024 it recorded 720,988 — barely a third as many — while
  deaths now outnumber births by more than two to one.</p>
  <h2>Births per year</h2>
  ${barChart(births.map((d) => ({ label: String(d.year), value: d.count })), { color: '#c2497d', fmtValue: millions })}
  <p class="src">Source: Vital Statistics, Ministry of Health, Labour and Welfare. 2024 is preliminary.</p>
  <h2>Deaths per year</h2>
  <table><thead><tr><th>Year</th><th>Deaths</th></tr></thead><tbody>${deathRows}</tbody></table>
  <p class="src">Source: Vital Statistics, Ministry of Health, Labour and Welfare.</p>
  <h2>Life expectancy at birth</h2>
  ${lineChart(lifeExpectancy.map((d) => ({ year: d.year, a: d.men, b: d.women })), { nameA: 'Men', nameB: 'Women' })}
  <p>Life expectancy dipped slightly after 2020 — to 81.09 years for men and
  87.14 for women in 2023 — after reaching 81.64 and 87.74 in 2020.</p>
  <p class="src">Source: Complete Life Tables, Ministry of Health, Labour and Welfare.</p>`;
}

export function economy() {
  return `
  <h1>Work &amp; Prices</h1>
  <p class="lede">Unemployment in Japan has stayed low by international
  standards — 2.5% on average in 2024 — while consumer prices, flat for two
  decades, have risen since 2022.</p>
  <h2>Unemployment rate (annual average, %)</h2>
  ${barChart(unemployment.map((d) => ({ label: String(d.year), value: d.rate })), { fmtValue: (n) => n.toFixed(1), unit: '%' })}
  <p class="src">Source: Labour Force Survey, Statistics Bureau of Japan.</p>
  <h2>Consumer prices (annual change, %)</h2>
  <table><thead><tr><th>Year</th><th>Change</th></tr></thead>
  <tbody>${cpiChange.map((d) => `<tr><td>${d.year}</td><td>${d.rate > 0 ? '+' : ''}${d.rate.toFixed(1)}%</td></tr>`).join('')}</tbody></table>
  <p>Prices fell 0.2% in 2021, then rose 2.5% in 2022, 3.2% in 2023 and 2.7% in
  2024 — the fastest sustained inflation Japan has seen since the early 1990s.</p>
  <p class="src">Source: Consumer Price Index, Statistics Bureau of Japan.</p>`;
}

export function prefectures() {
  const rows = topPrefectures.map((p, i) => `
    <tr data-name="${p.name.toLowerCase()}"><td>${i + 1}</td><td>${p.name}</td><td>${full(p.people)}</td>
    <td>${(p.people / 126146099 * 100).toFixed(1)}%</td></tr>`).join('');
  return `
  <h1>Prefectures</h1>
  <p class="lede">Japan has ${prefectureCount} prefectures. Tokyo alone holds
  14,047,594 people — 11.1% of the country — and the ten most populous
  prefectures together hold just over half the national population.</p>
  <h2>The ten most populous, 2020 Census</h2>
  ${hbarChart(topPrefectures.map((p) => ({ label: p.name, value: p.people })), { fmtValue: millions })}
  <label class="filter">Filter the table: <input type="text" id="pref-filter" placeholder="Type a prefecture name"></label>
  <table id="pref-table"><thead><tr><th>Rank</th><th>Prefecture</th><th>Population</th><th>Share</th></tr></thead>
  <tbody>${rows}</tbody></table>
  <p>At the other end of the scale, the least populous prefecture is
  ${leastPrefecture.name} with ${full(leastPrefecture.people)} people — Tokyo
  holds about twenty-five times as many.</p>
  <p class="src">Source: 2020 Population Census, Statistics Bureau of Japan.</p>`;
}

export function missing() {
  return `<h1>Not found</h1><p>That page is not part of this site.
  <a href="#/">Back to the overview</a>.</p>`;
}
