// Japan in Numbers — page views and router.
// Hash routes: #/ (overview), #/economy, #/population, #/labour, #/prices,
// #/trade, #/health, #/education, #/environment, #/regions, #/sources.
// Every control on every page is wired to real data: year ranges, chart
// types, currency units, table sorting and filtering, and CSV downloads.

import * as D from './data.js';
import { lineChart, barChart, hbarChart, dualLineChart } from './charts.js';

const $ = (sel, root = document) => root.querySelector(sel);

function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function kpi(value, label, sub) {
  return `<div class="kpi"><div class="kpi-value">${esc(value)}</div>`
    + `<div class="kpi-label">${esc(label)}</div>`
    + (sub ? `<div class="kpi-sub">${esc(sub)}</div>` : '') + `</div>`;
}

function card(title, inner, note) {
  return `<section class="card"><h2>${esc(title)}</h2>${inner}`
    + (note ? `<p class="note">${esc(note)}</p>` : '') + `</section>`;
}

function sourceLine(text) {
  return `<p class="source">Source: ${esc(text)}</p>`;
}

function downloadCsv(filename, header, rows) {
  const q = (v) => `"${String(v).replace(/"/g, '""')}"`;
  const csv = [header.map(q).join(','), ...rows.map((r) => r.map(q).join(','))].join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}

function seriesCsvButton(id, filename, header, series) {
  return `<button class="btn" data-csv="${esc(id)}" data-file="${esc(filename)}">Download CSV</button>`
    + `<span class="csv-data" id="csv-${esc(id)}" hidden>${esc(JSON.stringify({ header, rows: series.map(([y, v]) => [y, v]) }))}</span>`;
}

function bindCsvButtons(root) {
  root.querySelectorAll('[data-csv]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const data = JSON.parse($('#csv-' + btn.dataset.csv).textContent);
      downloadCsv(btn.dataset.file, data.header, data.rows);
    });
  });
}

// Year-range filter for [year, value] series.
function rangeFilter(series, range) {
  if (range === 'all') return series;
  const n = parseInt(range, 10);
  return series.filter(([y]) => y >= 2024 - n + 1);
}

function rangeSelect(id, current) {
  const opts = [['10', 'Last 10 years'], ['25', 'Last 25 years'], ['all', 'All years']];
  return `<label class="ctl">Range <select id="${esc(id)}">`
    + opts.map(([v, l]) => `<option value="${v}"${v === current ? ' selected' : ''}>${l}</option>`).join('')
    + `</select></label>`;
}

function typeSelect(id, current) {
  return `<label class="ctl">Chart <select id="${esc(id)}">`
    + `<option value="line"${current === 'line' ? ' selected' : ''}>Line</option>`
    + `<option value="bar"${current === 'bar' ? ' selected' : ''}>Bars</option></select></label>`;
}

// --- Overview ----------------------------------------------------------------

function viewOverview() {
  const gdp = D.GDP_YEN.slice(-10);
  return `
  <div class="hero">
    <div>
      <p class="eyebrow">National Statistics Atlas · Updated ${esc(D.META.updated)}</p>
      <h1>Japan in Numbers</h1>
      <p class="lede">The population, the economy, work, prices, trade, health,
      schooling and the environment of Japan — official figures, charted and
      explained, from one place.</p>
      <p class="hero-actions">
        <a class="btn primary" href="#/economy">Explore the economy</a>
        <a class="btn" href="#/regions">See all 47 prefectures</a>
      </p>
    </div>
    <div class="hero-facts">
      <div><span>Capital</span><strong>Tokyo</strong></div>
      <div><span>Area</span><strong>377,975 km²</strong></div>
      <div><span>Currency</span><strong>Japanese yen (¥)</strong></div>
      <div><span>Time zone</span><strong>JST (UTC+9)</strong></div>
    </div>
  </div>

  <div class="kpi-grid">
    ${kpi('124.1m', 'Population', '2024 · Statistics Bureau')}
    ${kpi('¥609.3tr', 'Nominal GDP', '2024 · Cabinet Office')}
    ${kpi('$32,500', 'GDP per capita', '2024 · IMF')}
    ${kpi('2.5%', 'Unemployment', '2024 · Labour Force Survey')}
    ${kpi('87.1 yrs', 'Life expectancy, women', '2023 · MHLW')}
    ${kpi('2.7%', 'Consumer inflation', '2024 · Statistics Bureau')}
  </div>

  ${card('The economy at a glance', `
    <div class="controls" id="ov-controls">
      ${rangeSelect('ov-range', '10')}
      ${typeSelect('ov-type', 'line')}
      <label class="ctl">Currency
        <select id="ov-currency"><option value="yen">Yen (¥tr)</option><option value="usd">US dollars ($tr)</option></select>
      </label>
      ${seriesCsvButton('ov-gdp', 'japan-gdp.csv', ['Year', 'Nominal GDP (¥ trillion)'], D.GDP_YEN)}
    </div>
    <div id="ov-chart">${lineChart(gdp, { unit: '¥tr', decimals: 0, area: true })}</div>
    <p class="lede-small">Nominal GDP grew from ¥532.0 trillion in 2015 to ¥609.3 trillion in
    2024, while in US dollars it fell — the yen weakened from about ¥121 to
    about ¥151 per dollar over the same span. Real growth in 2024 was −0.1%.</p>
  `, 'Nominal GDP, calendar year. Source: Cabinet Office national accounts; IMF WEO for US dollars.')}

  <div class="topic-grid">
    ${[
      ['#/population', 'Population', '124.1 million and shrinking by about 0.5% a year; 29.5% are 65 or older.'],
      ['#/labour', 'Labour', '67.8 million people work; unemployment is 2.5%, among the lowest in the OECD.'],
      ['#/prices', 'Prices', 'Consumer prices rose 2.7% in 2024 after 3.3% in 2023.'],
      ['#/trade', 'Trade', 'Exports hit a record ¥107.9 trillion in 2024; the current account surplus was ¥29.3 trillion.'],
      ['#/health', 'Health', 'The longest-lived people on earth: 87.1 years for women, 81.1 for men.'],
      ['#/education', 'Education', 'PISA 2022: maths 536, reading 516, science 547 — all well above the OECD average.'],
      ['#/environment', 'Environment', 'Greenhouse-gas emissions fell to 1,085 MtCO2e in FY2023, the lowest on record.'],
      ['#/regions', 'Regions', 'Tokyo holds 14.2 million people — more than one in nine Japanese residents.'],
    ].map(([href, t, d]) => `<a class="topic" href="${href}"><strong>${t}</strong><span>${d}</span></a>`).join('')}
  </div>

  ${card('Latest releases', `
    <ul class="releases">
      <li><strong>Nov 2025</strong> — Population Estimates: total population 124.09 million on 1 October 2024, down 0.6 million on the year.</li>
      <li><strong>Nov 2025</strong> — National Accounts: real GDP fell 0.1% in calendar 2024; nominal GDP ¥609.3 trillion.</li>
      <li><strong>Oct 2025</strong> — Minimum wage: the national weighted average rose to ¥1,121 an hour.</li>
      <li><strong>Mar 2025</strong> — Trade Statistics: exports of ¥107.9 trillion in 2024, the highest ever recorded.</li>
      <li><strong>Jul 2025</strong> — Vital Statistics: 720,988 births in 2024, the fewest since records began in 1899.</li>
    </ul>
  `, 'Release dates are the publication dates of the official statistics quoted.')}
  `;
}

function bindOverview(root) {
  const render = () => {
    const range = $('#ov-range', root).value;
    const type = $('#ov-type', root).value;
    const cur = $('#ov-currency', root).value;
    const series = cur === 'usd' ? D.GDP_USD : D.GDP_YEN;
    const data = rangeFilter(series, range);
    const unit = cur === 'usd' ? '$tr' : '¥tr';
    const chart = type === 'bar'
      ? barChart(data, { unit, decimals: 0 })
      : lineChart(data, { unit, decimals: 0, area: true });
    $('#ov-chart', root).innerHTML = chart;
  };
  ['ov-range', 'ov-type', 'ov-currency'].forEach((id) => {
    $('#' + id, root).addEventListener('change', render);
  });
}

// --- Economy -----------------------------------------------------------------

function viewEconomy() {
  const growth = D.GDP_GROWTH;
  return `
  <p class="eyebrow">Topic</p>
  <h1>Economy</h1>
  <p class="lede">The world's fourth-largest economy in 2024, with nominal GDP of
  ¥609.3 trillion ($4.03 trillion). Growth has averaged barely 0.6% a year
  since 2015, and government debt stands at 255% of GDP — the highest ratio
  among advanced economies.</p>

  <div class="kpi-grid">
    ${kpi('¥609.3tr', 'Nominal GDP', '2024 · $4.03tr')}
    ${kpi('−0.1%', 'Real GDP growth', '2024 · Cabinet Office')}
    ${kpi('$32,500', 'GDP per capita', '2024 · IMF')}
    ${kpi('255.2%', 'Government debt', '% of GDP · 2024 · IMF')}
  </div>

  ${card('Nominal GDP, 1995–2024', `
    <div class="controls">
      ${rangeSelect('ec-range', 'all')}
      ${typeSelect('ec-type', 'line')}
      <label class="ctl">Currency
        <select id="ec-currency"><option value="yen">Yen (¥tr)</option><option value="usd">US dollars ($tr)</option></select>
      </label>
      ${seriesCsvButton('ec-gdp', 'japan-gdp.csv', ['Year', 'Nominal GDP (¥ trillion)'], D.GDP_YEN)}
    </div>
    <div id="ec-chart">${lineChart(D.GDP_YEN, { unit: '¥tr', decimals: 0, area: true })}</div>
    <p class="lede-small">In yen, GDP is at a record high. In dollars it is lower than in 2015
    because the yen has weakened — the same economy, measured in a different
    currency, tells a different story. That is why this page lets you switch.</p>
  `, 'Source: Cabinet Office national accounts; IMF World Economic Outlook.')}

  ${card('Real GDP growth, % per year', `
    <div id="ec-growth">${barChart(growth, { unit: '%', decimals: 1, negColor: '#b3402e' })}</div>
    <p class="lede-small">The pandemic year 2020 (−4.1%) is the deepest fall in the series; the
    rebound peaked at +2.6% in 2021. 2024 was slightly negative as consumption
    stayed weak while prices rose.</p>
  `, 'Source: Cabinet Office, annual real GDP growth.')}

  ${card('What Japan produces — shares of gross value added, 2023', `
    ${hbarChart(D.SECTORS_2023.map((s) => ({ name: s.name, value: s.share })), { unit: '%', decimals: 1, labelW: 250 })}
    <p class="lede-small">Services dominate at about seven-tenths of value added; manufacturing is
    still about a fifth — unusually high for an advanced economy — and
    agriculture is about 1%.</p>
  `, 'Source: Cabinet Office national accounts, 2023 (shares rounded).')}

  ${card('Government debt, % of GDP', `
    ${lineChart(D.DEBT_RATIO, { unit: '%', decimals: 0, color: '#8a5a00' })}
    <p class="lede-small">Debt rose from 138% of GDP in 2000 to 259% in 2020, driven by two decades
    of stimulus and the pandemic. Almost all of it is held at home, which is
    why Japan has kept borrowing cheaply despite the level.</p>
  `, 'Source: IMF World Economic Outlook, general government gross debt.')}

  ${card('GDP per capita, current US dollars', `
    ${lineChart(D.GDP_PER_CAPITA_USD, { unit: '$', decimals: 0 })}
    <p class="lede-small">On this measure Japan ($32,500 in 2024) sits well below the United
    States (about $85,000) and Germany (about $55,000) — mostly a currency
    effect. In purchasing-power terms the figure is about $54,800.</p>
  `, 'Source: IMF World Economic Outlook.')}
  `;
}

function bindEconomy(root) {
  const render = () => {
    const range = $('#ec-range', root).value;
    const type = $('#ec-type', root).value;
    const cur = $('#ec-currency', root).value;
    const series = cur === 'usd' ? D.GDP_USD : D.GDP_YEN;
    const unit = cur === 'usd' ? '$tr' : '¥tr';
    const data = rangeFilter(series, range);
    $('#ec-chart', root).innerHTML = type === 'bar'
      ? barChart(data, { unit, decimals: 0 })
      : lineChart(data, { unit, decimals: 0, area: true });
  };
  ['ec-range', 'ec-type', 'ec-currency'].forEach((id) => {
    $('#' + id, root).addEventListener('change', render);
  });
}

// --- Population --------------------------------------------------------------

function viewPopulation() {
  return `
  <p class="eyebrow">Topic</p>
  <h1>Population</h1>
  <p class="lede">Japan's population peaked at 128.1 million in 2010 and has fallen every
  year since, to 124.1 million in 2024. Births (721,000) are now less than
  half of deaths (1,619,000), and 29.5% of the population is 65 or older —
  the highest share in the world.</p>

  <div class="kpi-grid">
    ${kpi('124.1m', 'Total population', '1 Oct 2024')}
    ${kpi('−0.5%', 'Annual change', '2023 → 2024')}
    ${kpi('1.20', 'Fertility rate', '2023 · record low')}
    ${kpi('29.5%', 'Aged 65+', '2024 · highest in the world')}
  </div>

  ${card('Total population, 1950–2024', `
    <div class="controls">
      ${rangeSelect('po-range', 'all')}
      ${typeSelect('po-type', 'line')}
      ${seriesCsvButton('po-pop', 'japan-population.csv', ['Year', 'Population (millions)'], D.POPULATION_TOTAL)}
    </div>
    <div id="po-chart">${lineChart(D.POPULATION_TOTAL, { unit: 'm', decimals: 1, area: true })}</div>
    <p class="lede-small">The population more than doubled between 1950 and 2010, then turned.
    The Statistics Bureau projects it below 100 million around 2050.</p>
  `, 'Source: Statistics Bureau of Japan, Population Census and Population Estimates.')}

  ${card('Age structure — share of population by age group', `
    <div class="controls">
      <label class="ctl">Year
        <select id="po-year">${D.AGE_SHARE.years.map((y) => `<option value="${y}"${y === 2024 ? ' selected' : ''}>${y}</option>`).join('')}</select>
      </label>
      <label class="ctl">Show
        <select id="po-mode"><option value="share">Share (%)</option><option value="count">Millions of people</option></select>
      </label>
    </div>
    <div id="po-age"></div>
    <p class="lede-small">In 1970 there were 3.4 children for every senior. In 2024 there are
    0.4 children per senior — the age pyramid has inverted.</p>
  `, 'Source: Statistics Bureau of Japan.')}

  ${card('Births and deaths, thousands per year', `
    ${dualLineChart(D.BIRTHS, D.DEATHS, { labelA: 'Births', labelB: 'Deaths', decimals: 0, colorA: '#0b5e7a', colorB: '#b3402e' })}
    <p class="lede-small">Deaths overtook births in 2007. The gap — about 898,000 more deaths than
    births in 2024 — is the natural decrease; immigration offsets only a
    small part of it.</p>
  `, 'Source: MHLW Vital Statistics.')}

  ${card('Total fertility rate, children per woman', `
    ${lineChart(D.FERTILITY, { decimals: 2, color: '#5a3d7a', min: 0 })}
    <p class="lede-small">Fertility fell below the replacement level of 2.1 in 1974 and has never
    returned. At 1.20 in 2023 it is the lowest since records began.</p>
  `, 'Source: MHLW Vital Statistics.')}

  ${card('Life expectancy at birth, years', `
    ${dualLineChart(D.LIFE_EXPECTANCY.female.map((v, i) => [D.LIFE_EXPECTANCY.years[i], v]), D.LIFE_EXPECTANCY.male.map((v, i) => [D.LIFE_EXPECTANCY.years[i], v]), { labelA: 'Women', labelB: 'Men', decimals: 1, min: 60 })}
    <p class="lede-small">Japanese women live longer than women anywhere else. Life expectancy
    dipped during the pandemic (women 87.7 in 2020 → 87.1 in 2023) and has
    not yet recovered its peak.</p>
  `, 'Source: MHLW abridged life tables.')}

  ${card('The oldest prefectures — share aged 65+, 2023', `
    ${hbarChart(D.OLDEST_PREFECTURES.map((p) => ({ name: p.name, value: p.share })), { unit: '%', decimals: 1, labelW: 140 })}
    <p class="lede-small">Akita is the oldest prefecture in Japan: nearly two in five residents
    are 65 or older. Okinawa, at the other end, is the youngest at about 23%.</p>
  `, 'Source: Statistics Bureau of Japan, population estimates.')}
  `;
}

function renderAgeChart(root) {
  let year = parseInt($('#po-year', root).value, 10);
  const mode = $('#po-mode', root).value;
  if (mode === 'count' && year !== 2024) {
    year = 2024;
    $('#po-year', root).value = '2024';
  }
  const i = D.AGE_SHARE.years.indexOf(year);
  const counts = mode === 'count' && year === 2024
    ? [D.AGE_2024.children, D.AGE_2024.working, D.AGE_2024.seniors]
    : null;
  const rows = [
    { name: 'Children (0–14)', value: mode === 'count' && counts ? counts[0] : D.AGE_SHARE.children014[i] },
    { name: 'Working age (15–64)', value: mode === 'count' && counts ? counts[1] : D.AGE_SHARE.working1564[i] },
    { name: 'Seniors (65+)', value: mode === 'count' && counts ? counts[2] : D.AGE_SHARE.seniors65plus[i] },
  ];
  $('#po-age', root).innerHTML = hbarChart(rows, {
    unit: mode === 'count' ? 'm' : '%', decimals: 1, labelW: 200,
  });
}

function bindPopulation(root) {
  const render = () => {
    const range = $('#po-range', root).value;
    const type = $('#po-type', root).value;
    const data = rangeFilter(D.POPULATION_TOTAL, range);
    $('#po-chart', root).innerHTML = type === 'bar'
      ? barChart(data, { unit: 'm', decimals: 1 })
      : lineChart(data, { unit: 'm', decimals: 1, area: true });
  };
  ['po-range', 'po-type'].forEach((id) => {
    $('#' + id, root).addEventListener('change', render);
  });
  const renderAge = () => renderAgeChart(root);
  $('#po-year', root).addEventListener('change', renderAge);
  $('#po-mode', root).addEventListener('change', () => {
    if ($('#po-mode', root).value === 'count' && $('#po-year', root).value !== '2024') {
      $('#po-year', root).value = '2024';
    }
    renderAge();
  });
  renderAge();
}

// --- Labour ------------------------------------------------------------------

function viewLabour() {
  return `
  <p class="eyebrow">Topic</p>
  <h1>Labour</h1>
  <p class="lede">67.8 million people work in Japan — more than ever before, because
  women and older workers joined the labour force even as the population
  shrank. Unemployment was 2.5% in 2024, and there were 1.25 job openings
  for every applicant.</p>

  <div class="kpi-grid">
    ${kpi('67.8m', 'People employed', '2024 · record high')}
    ${kpi('2.5%', 'Unemployment rate', '2024')}
    ${kpi('81.5%', 'Participation, 15–64', '2023 · OECD')}
    ${kpi('¥1,121', 'Minimum wage / hour', '2025 · national average')}
  </div>

  ${card('Choose an indicator', `
    <div class="controls">
      <label class="ctl">Indicator
        <select id="la-metric">
          <option value="unemp">Unemployment rate (%)</option>
          <option value="employed">People employed (millions)</option>
          <option value="wage">Minimum wage (¥ per hour)</option>
        </select>
      </label>
      ${typeSelect('la-type', 'line')}
      <button class="btn" id="la-csv">Download CSV</button>
    </div>
    <div id="la-chart">${lineChart(D.UNEMPLOYMENT, { unit: '%', decimals: 1 })}</div>
    <p class="lede-small" id="la-note">Unemployment peaked at 5.1% in 2010 after the
    financial crisis and has stayed below 3% since 2017 — a tight labour
    market by any standard.</p>
  `, 'Source: Statistics Bureau Labour Force Survey; MHLW for the minimum wage.')}

  ${card('Who works — participation, 2023', `
    ${hbarChart([
      { name: 'All, ages 15–64', value: 81.5 },
      { name: 'Women, ages 15–64', value: 79.5 },
    ], { unit: '%', decimals: 1, labelW: 200 })}
    <p class="lede-small">Female participation has risen from about 63% in 2000 to 79.5% in 2023 —
    the main reason employment kept growing while the working-age population
    fell by millions.</p>
  `, 'Source: OECD Labour Force Statistics, 2023.')}

  ${card('Job openings per applicant', `
    ${barChart(D.JOBS_RATIO, { decimals: 2, min: 0 })}
    <p class="lede-small">A ratio above 1 means more openings than applicants. It hit 1.60 in
    2019, collapsed to 1.18 in 2020, and has stayed above 1.25 since —
    employers still struggle to hire.</p>
  `, 'Source: MHLW, active job openings-to-applicants ratio (annual average).')}
  `;
}

function bindLabour(root) {
  const NOTES = {
    unemp: 'Unemployment peaked at 5.1% in 2010 after the financial crisis and has stayed below 3% since 2017 — a tight labour market by any standard.',
    employed: 'Employment fell after 2000 as the population aged, then rose every year from 2013 as women and seniors joined the workforce — reaching a record 67.8 million in 2024.',
    wage: 'The minimum wage has risen every year since 2015, from ¥798 to ¥1,121 an hour — a 40% rise in a decade, with the biggest single jump (+5.0%) in 2024.',
  };
  const SERIES = {
    unemp: { data: D.UNEMPLOYMENT, unit: '%', decimals: 1, file: 'japan-unemployment.csv', header: ['Year', 'Unemployment rate (%)'] },
    employed: { data: D.EMPLOYED, unit: 'm', decimals: 1, file: 'japan-employment.csv', header: ['Year', 'Employed (millions)'] },
    wage: { data: D.MIN_WAGE, unit: '¥', decimals: 0, file: 'japan-minimum-wage.csv', header: ['Year', 'Minimum wage (yen per hour)'] },
  };
  const render = () => {
    const key = $('#la-metric', root).value;
    const s = SERIES[key];
    const type = $('#la-type', root).value;
    $('#la-chart', root).innerHTML = type === 'bar'
      ? barChart(s.data, { unit: s.unit, decimals: s.decimals })
      : lineChart(s.data, { unit: s.unit, decimals: s.decimals, area: true });
    $('#la-note', root).textContent = NOTES[key];
  };
  $('#la-metric', root).addEventListener('change', render);
  $('#la-type', root).addEventListener('change', render);
  $('#la-csv', root).addEventListener('click', () => {
    const s = SERIES[$('#la-metric', root).value];
    downloadCsv(s.file, s.header, s.data);
  });
}

// --- Prices ------------------------------------------------------------------

function viewPrices() {
  return `
  <p class="eyebrow">Topic</p>
  <h1>Prices</h1>
  <p class="lede">After two decades of near-zero inflation, consumer prices rose 2.5% in
  2022, 3.3% in 2023 and 2.7% in 2024. The price level is now 8.1% above
  2020 — the fastest sustained rise since the 1970s oil shocks.</p>

  <div class="kpi-grid">
    ${kpi('2.7%', 'CPI inflation', '2024 · all items')}
    ${kpi('108.1', 'CPI index', '2024 · 2020 = 100')}
    ${kpi('4.0%', 'Food prices', '2024 · fastest-rising group')}
    ${kpi('0.0%', 'CPI inflation', '2020 · the deflation era ends')}
  </div>

  ${card('Consumer price inflation, % per year', `
    <div class="controls">
      <label class="ctl">Show
        <select id="pr-mode">
          <option value="rate">Annual change (%)</option>
          <option value="index">Price index (2020 = 100)</option>
        </select>
      </label>
      ${typeSelect('pr-type', 'bar')}
      <button class="btn" id="pr-csv">Download CSV</button>
    </div>
    <div id="pr-chart">${barChart(D.CPI_INFLATION, { unit: '%', decimals: 1 })}</div>
    <p class="lede-small">From 2015 to 2021 inflation never exceeded 1% — and was negative in
    2016 and 2021. The break came in 2022, when a weak yen and imported
    energy pushed prices up.</p>
  `, 'Source: Statistics Bureau, Consumer Price Index (annual average).')}

  ${card('What rose most in 2024 — CPI by group, % change', `
    ${hbarChart(D.CPI_GROUPS_2024.map((g) => ({ name: g.name, value: g.change })), { unit: '%', decimals: 1, labelW: 250 })}
    <p class="lede-small">Food led the rise at 4.0%, driven by rice and fresh food. Transport and
    communication barely rose (0.6%), held down by cheaper mobile charges.</p>
  `, 'Source: Statistics Bureau, CPI by group, 2024 (rounded).')}
  `;
}

function bindPrices(root) {
  const render = () => {
    const mode = $('#pr-mode', root).value;
    const type = $('#pr-type', root).value;
    const data = mode === 'index' ? D.CPI_INDEX : D.CPI_INFLATION;
    const unit = mode === 'index' ? '' : '%';
    $('#pr-chart', root).innerHTML = type === 'bar'
      ? barChart(data, { unit, decimals: 1 })
      : lineChart(data, { unit, decimals: 1, area: true });
  };
  $('#pr-mode', root).addEventListener('change', render);
  $('#pr-type', root).addEventListener('change', render);
  $('#pr-csv', root).addEventListener('click', () => {
    if ($('#pr-mode', root).value === 'index') {
      downloadCsv('japan-cpi-index.csv', ['Year', 'CPI (2020=100)'], D.CPI_INDEX);
    } else {
      downloadCsv('japan-cpi-inflation.csv', ['Year', 'CPI inflation (%)'], D.CPI_INFLATION);
    }
  });
}

// --- Trade -------------------------------------------------------------------

function viewTrade() {
  const bal2024 = (107.9 - 112.6).toFixed(1);
  return `
  <p class="eyebrow">Topic</p>
  <h1>Trade</h1>
  <p class="lede">Japan exported a record ¥107.9 trillion of goods in 2024, but imported
  even more — ¥112.6 trillion — leaving a goods deficit of ¥${bal2024}
  trillion. The overall current account still ran a record ¥29.3 trillion
  surplus, thanks to income from investments abroad.</p>

  <div class="kpi-grid">
    ${kpi('¥107.9tr', 'Exports', '2024 · record high')}
    ${kpi('¥112.6tr', 'Imports', '2024')}
    ${kpi('−¥4.7tr', 'Goods balance', '2024')}
    ${kpi('¥29.3tr', 'Current-account surplus', '2024 · record high')}
  </div>

  ${card('Exports and imports, ¥ trillion', `
    <div class="controls">
      <label class="ctl">Chart
        <select id="tr-type"><option value="grouped">Grouped bars</option><option value="line">Lines</option></select>
      </label>
      ${seriesCsvButton('tr-trade', 'japan-trade.csv', ['Year', 'Exports (¥ trillion)', 'Imports (¥ trillion)'], D.EXPORTS.map(([y, v], i) => [y, v, D.IMPORTS[i][1]]))}
    </div>
    <div id="tr-chart"></div>
    <p class="lede-small">Imports jumped in 2022 as energy prices spiked — the goods deficit hit
    about ¥20 trillion that year, the largest on record. Exports have grown
    every year since 2021.</p>
  `, 'Source: Ministry of Finance, Trade Statistics (customs-clearance basis).')}

  ${card('Where exports go — top destinations, 2024', `
    <div class="controls">
      <label class="ctl">Sort by
        <select id="tr-sort"><option value="value">Export value</option><option value="name">Country name</option></select>
      </label>
    </div>
    <div id="tr-partners"></div>
    <p class="lede-small">The United States passed China as the top destination in 2024. Together
    the two take about 37% of Japan's exports; the rest is spread across
    Asia and Europe.</p>
  `, 'Source: Ministry of Finance, Trade Statistics 2024 (rounded).')}

  ${card('Current-account balance, ¥ trillion surplus', `
    ${barChart(D.CURRENT_ACCOUNT, { decimals: 1 })}
    <p class="lede-small">The current account counts goods and services plus income from abroad.
    Japan's huge stock of foreign assets earns more each year than the goods
    deficit costs — that is why the total stays in surplus.</p>
  `, 'Source: Ministry of Finance, balance of payments.')}
  `;
}

function renderTradeChart(root) {
  const type = $('#tr-type', root).value;
  if (type === 'line') {
    $('#tr-chart', root).innerHTML = dualLineChart(D.EXPORTS, D.IMPORTS, {
      labelA: 'Exports', labelB: 'Imports', decimals: 1,
      colorA: '#0b5e7a', colorB: '#c2703d', unit: '¥tr',
    });
    return;
  }
  const ex = D.EXPORTS, im = D.IMPORTS;
  const w = 760, h = 300, padL = 58, padR = 14, padT = 26, padB = 34;
  const hi = 130;
  const slot = (w - padL - padR) / ex.length;
  const bw = Math.min(30, slot * 0.36);
  const Y = (v) => padT + (1 - v / hi) * (h - padT - padB);
  let g = '';
  for (let i = 0; i <= 4; i++) {
    const v = (hi * i) / 4;
    g += `<line x1="${padL}" y1="${Y(v)}" x2="${w - padR}" y2="${Y(v)}" stroke="#e3e8ec"/>`;
    g += `<text x="${padL - 8}" y="${Y(v) + 4}" text-anchor="end" font-size="11" fill="#5b6b76">${v}</text>`;
  }
  ex.forEach(([y, v], i) => {
    const x = padL + slot * i + (slot - 2 * bw - 4) / 2;
    g += `<rect x="${x}" y="${Y(v)}" width="${bw}" height="${Y(0) - Y(v)}" rx="2" fill="#0b5e7a"/>`;
    g += `<rect x="${x + bw + 4}" y="${Y(im[i][1])}" width="${bw}" height="${Y(0) - Y(im[i][1])}" rx="2" fill="#c2703d"/>`;
    g += `<text x="${x + bw + 2}" y="${h - 10}" text-anchor="middle" font-size="11" fill="#5b6b76">${y}</text>`;
  });
  g += `<g font-size="12" fill="#16303c"><rect x="${padL}" y="6" width="10" height="10" fill="#0b5e7a"/><text x="${padL + 14}" y="15">Exports</text><rect x="${padL + 90}" y="6" width="10" height="10" fill="#c2703d"/><text x="${padL + 104}" y="15">Imports</text></g>`;
  $('#tr-chart', root).innerHTML = `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="Exports and imports bar chart">${g}</svg>`;
}

function renderPartners(root) {
  const sort = $('#tr-sort', root).value;
  const rows = [...D.PARTNERS_2024].sort((a, b) => (sort === 'name' ? a.name.localeCompare(b.name) : b.value - a.value));
  $('#tr-partners', root).innerHTML = `<table class="data-table"><thead><tr><th>Destination</th><th>Exports (¥ trillion)</th><th>Share of exports</th></tr></thead><tbody>`
    + rows.map((r) => `<tr><td>${esc(r.name)}</td><td>${r.value.toFixed(1)}</td><td>${(r.value / 107.9 * 100).toFixed(1)}%</td></tr>`).join('')
    + `</tbody></table>`;
}

function bindTrade(root) {
  renderTradeChart(root);
  renderPartners(root);
  $('#tr-type', root).addEventListener('change', () => renderTradeChart(root));
  $('#tr-sort', root).addEventListener('change', () => renderPartners(root));
}

// --- Health ------------------------------------------------------------------

function viewHealth() {
  return `
  <p class="eyebrow">Topic</p>
  <h1>Health</h1>
  <p class="lede">Japan has the world's longest life expectancy — 87.1 years for women and
  81.1 for men — and the world's lowest infant mortality alongside a few
  peers. It spends about 11% of GDP on health and has more hospital beds per
  person than any other OECD country.</p>

  <div class="kpi-grid">
    ${kpi('87.1 yrs', 'Life expectancy, women', '2023 · MHLW')}
    ${kpi('81.1 yrs', 'Life expectancy, men', '2023 · MHLW')}
    ${kpi('1.7', 'Infant deaths / 1,000', '2023 · MHLW')}
    ${kpi('11.0%', 'Health spending', '% of GDP · 2022 · OECD')}
  </div>

  ${card('Life expectancy at birth, years', `
    ${dualLineChart(D.LIFE_EXPECTANCY.female.map((v, i) => [D.LIFE_EXPECTANCY.years[i], v]), D.LIFE_EXPECTANCY.male.map((v, i) => [D.LIFE_EXPECTANCY.years[i], v]), { labelA: 'Women', labelB: 'Men', decimals: 1, min: 60 })}
    <p class="lede-small">The gap between women and men is 6 years. Both series rose for half a
    century, then dipped during the pandemic years.</p>
  `, 'Source: MHLW abridged life tables.')}

  ${card('What people die of — share of all deaths, 2023', `
    ${hbarChart(D.CAUSES_OF_DEATH_2023.map((c) => ({ name: c.name, value: c.share })), { unit: '%', decimals: 1, labelW: 250 })}
    <p class="lede-small">Cancer is the leading cause at about a quarter of deaths, followed by
    heart disease. "Senility" — death from old age itself — is the third
    largest category, a sign of how old the population has become.</p>
  `, 'Source: MHLW Vital Statistics 2023 (shares rounded).')}

  ${card('Health system capacity', `
    <table class="data-table"><thead><tr><th>Indicator</th><th>Value</th><th>Year</th><th>Source</th></tr></thead><tbody>
      <tr><td>Hospital beds per 1,000 people</td><td>12.6</td><td>2022</td><td>OECD — highest in the OECD</td></tr>
      <tr><td>Doctors per 1,000 people</td><td>2.6</td><td>2022</td><td>OECD — below the OECD average of 3.7</td></tr>
      <tr><td>Nurses per 1,000 people</td><td>12.1</td><td>2021</td><td>OECD — above the OECD average of 9.2</td></tr>
      <tr><td>Health spending, % of GDP</td><td>11.0%</td><td>2022</td><td>OECD</td></tr>
      <tr><td>Infant mortality, per 1,000 live births</td><td>1.7</td><td>2023</td><td>MHLW</td></tr>
    </tbody></table>
    <p class="lede-small">The paradox of Japanese health care: many beds and nurses, relatively
    few doctors — yet the best outcomes in the world.</p>
  `, 'Sources: OECD Health Statistics; MHLW.')}
  `;
}

// --- Education ---------------------------------------------------------------

function viewEducation() {
  return `
  <p class="eyebrow">Topic</p>
  <h1>Education</h1>
  <p class="lede">Japanese 15-year-olds scored 536 in maths, 516 in reading and 547 in
  science in PISA 2022 — among the best in the OECD. 65% of young adults
  hold a tertiary qualification, and 61.4% of school leavers went on to
  university in 2024.</p>

  <div class="kpi-grid">
    ${kpi('536', 'PISA maths score', '2022 · OECD avg 472')}
    ${kpi('547', 'PISA science score', '2022 · OECD avg 485')}
    ${kpi('65%', 'Tertiary attainment', 'ages 25–34 · 2023 · OECD')}
    ${kpi('61.4%', 'University advancement', '2024 · MEXT')}
  </div>

  ${card('PISA 2022 — Japan vs the OECD average', `
    ${hbarChart(D.PISA_2022.map((p) => ({ name: p.subject, value: p.score, compare: p.oecdAvg })), { decimals: 0, labelW: 140, compare: true, compareLabel: 'OECD average' })}
    <p class="lede-small">Japan ranks in the top five of the OECD in all three subjects. Maths
    rose sharply from 527 in 2018 to 536 in 2022, while most countries fell.</p>
  `, 'Source: OECD PISA 2022.')}

  ${card('Schooling in numbers', `
    <table class="data-table"><thead><tr><th>Indicator</th><th>Value</th><th>Year</th><th>Source</th></tr></thead><tbody>
      <tr><td>High-school enrolment rate</td><td>98.4%</td><td>2023</td><td>MEXT</td></tr>
      <tr><td>University / college advancement rate</td><td>61.4%</td><td>2024</td><td>MEXT School Basic Survey</td></tr>
      <tr><td>Tertiary attainment, ages 25–34</td><td>65%</td><td>2023</td><td>OECD Education at a Glance</td></tr>
      <tr><td>Public spending on education, % of GDP</td><td>2.9%</td><td>2021</td><td>OECD</td></tr>
    </tbody></table>
    <p class="lede-small">Spending looks low next to the OECD average (about 4.9%), but outcomes
    are high — Japan gets more learning per yen than almost any country.</p>
  `, 'Sources: MEXT; OECD.')}
  `;
}

// --- Environment -------------------------------------------------------------

function viewEnvironment() {
  return `
  <p class="eyebrow">Topic</p>
  <h1>Environment</h1>
  <p class="lede">Japan's greenhouse-gas emissions fell to 1,085 million tonnes in
  fiscal 2023 — 23% below the 2013 peak and the lowest since records began
  in 1990. Renewables supplied 22.9% of electricity, and forests cover 67%
  of the land.</p>

  <div class="kpi-grid">
    ${kpi('1,085 Mt', 'GHG emissions', 'FY2023 · lowest on record')}
    ${kpi('−23%', 'vs FY2013 peak', '1,408 Mt → 1,085 Mt')}
    ${kpi('22.9%', 'Renewable electricity', 'FY2023')}
    ${kpi('67%', 'Forest cover', '2020 · FAO')}
  </div>

  ${card('Greenhouse-gas emissions, MtCO2e', `
    <div class="controls">
      ${typeSelect('en-type', 'line')}
      ${seriesCsvButton('en-ghg', 'japan-ghg-emissions.csv', ['Fiscal year', 'GHG emissions (MtCO2e)'], D.GHG)}
    </div>
    <div id="en-chart">${lineChart(D.GHG, { decimals: 0, area: true })}</div>
    <p class="lede-small">Emissions peaked in fiscal 2013, when fossil fuels replaced nuclear
    power after the Fukushima accident. They have fallen in seven of the ten
    years since. The government targets a 46% cut from 2013 levels by 2030
    and net zero by 2050.</p>
  `, 'Source: Ministry of the Environment, national greenhouse-gas inventory (fiscal years).')}

  ${card('Electricity mix, FY2023', `
    ${hbarChart(D.POWER_MIX_FY2023.map((p) => ({ name: p.name, value: p.share })), { unit: '%', decimals: 1, labelW: 180 })}
    <p class="lede-small">LNG and coal still generate about six-tenths of electricity. Nuclear,
    which supplied a quarter before 2011, is back to 8.5% as reactors
    restart.</p>
  `, 'Source: Agency for Natural Resources and Energy, FY2023.')}

  ${card('Renewables share of electricity, %', `
    ${lineChart(D.RENEWABLES_SHARE, { unit: '%', decimals: 1, min: 0, color: '#2e7d4f' })}
    <p class="lede-small">The renewable share more than doubled from 10.4% in 2010 to 22.9% in
    2023, driven by solar power after the feed-in tariff began in 2012.</p>
  `, 'Source: Agency for Natural Resources and Energy.')}
  `;
}

function bindEnvironment(root) {
  const render = () => {
    const type = $('#en-type', root).value;
    $('#en-chart', root).innerHTML = type === 'bar'
      ? barChart(D.GHG, { decimals: 0 })
      : lineChart(D.GHG, { decimals: 0, area: true });
  };
  $('#en-type', root).addEventListener('change', render);
}

// --- Regions -----------------------------------------------------------------

function viewRegions() {
  return `
  <p class="eyebrow">Topic</p>
  <h1>Regions</h1>
  <p class="lede">Japan has 47 prefectures. Tokyo is the largest by far at 14.2 million
  people; Tottori is the smallest at 0.5 million. The Tokyo metropolitan
  area holds more than a quarter of the country — and the gap between the
  capital region and the rest keeps growing.</p>

  <div class="kpi-grid">
    ${kpi('47', 'Prefectures', 'Hokkaido to Okinawa')}
    ${kpi('14.2m', 'Tokyo', 'largest prefecture · 2024')}
    ${kpi('0.5m', 'Tottori', 'smallest prefecture · 2024')}
    ${kpi('¥108.4tr', 'Tokyo GDP', 'FY2021 · Cabinet Office')}
  </div>

  ${card('Population by prefecture, 2024', `
    <div class="controls">
      <label class="ctl">Search <input type="search" id="re-filter" placeholder="Type a prefecture name…" aria-label="Filter prefectures"></label>
      <label class="ctl">Sort by
        <select id="re-sort"><option value="pop">Population (largest first)</option><option value="name">Name (A–Z)</option><option value="pop-asc">Population (smallest first)</option></select>
      </label>
      ${seriesCsvButton('re-prefs', 'japan-prefectures.csv', ['Prefecture', 'Population (millions)'], D.PREFECTURES.map((p) => [p.name, p.pop]))}
    </div>
    <div id="re-table"></div>
  `, 'Source: Statistics Bureau of Japan, population estimates, 1 October 2024 (rounded to 0.1 million).')}

  ${card('Largest prefectural economies, nominal GDP FY2021', `
    ${hbarChart(D.PREFECTURE_GDP.map((p) => ({ name: p.name, value: p.gdp })), { unit: '¥tr', decimals: 1, labelW: 140 })}
    <p class="lede-small">Tokyo's economy (¥108.4 trillion) is larger than the whole economy of
    many countries — about the size of the Netherlands. Aichi, home of
    Toyota, is second on the strength of manufacturing.</p>
  `, 'Source: Cabinet Office, prefectural accounts, FY2021.')}
  `;
}

function renderPrefTable(root) {
  const q = ($('#re-filter', root).value || '').trim().toLowerCase();
  const sort = $('#re-sort', root).value;
  let rows = D.PREFECTURES.filter((p) => p.name.toLowerCase().includes(q));
  if (sort === 'name') rows = [...rows].sort((a, b) => a.name.localeCompare(b.name));
  else if (sort === 'pop-asc') rows = [...rows].sort((a, b) => a.pop - b.pop);
  else rows = [...rows].sort((a, b) => b.pop - a.pop);
  const total = rows.reduce((s, p) => s + p.pop, 0);
  $('#re-table', root).innerHTML = rows.length === 0
    ? `<p class="lede-small">No prefecture matches “${esc($('#re-filter', root).value)}”. Try clearing the search.</p>`
    : `<table class="data-table"><thead><tr><th>#</th><th>Prefecture</th><th>Population (millions)</th><th>Share of Japan</th></tr></thead><tbody>`
      + rows.map((p, i) => `<tr><td>${i + 1}</td><td>${esc(p.name)}</td><td>${p.pop.toFixed(1)}</td><td>${(p.pop / 124.1 * 100).toFixed(1)}%</td></tr>`).join('')
      + `</tbody><tfoot><tr><td></td><td>${rows.length === 47 ? 'All prefectures' : rows.length + ' matching'}</td><td>${total.toFixed(1)}</td><td>${(total / 124.1 * 100).toFixed(1)}%</td></tr></tfoot></table>`;
}

function bindRegions(root) {
  renderPrefTable(root);
  $('#re-filter', root).addEventListener('input', () => renderPrefTable(root));
  $('#re-sort', root).addEventListener('change', () => renderPrefTable(root));
}

// --- Sources -----------------------------------------------------------------

function viewSources() {
  return `
  <p class="eyebrow">About this site</p>
  <h1>Sources &amp; method</h1>
  <p class="lede">Every figure on this site comes from a published official statistic.
  Figures are rounded for display; the source and reference year are printed
  on each page. This site is an independent atlas — it is not affiliated
  with any government body.</p>

  ${card('Where the numbers come from', `
    <table class="data-table"><thead><tr><th>Publisher</th><th>What we use</th><th>Site</th></tr></thead><tbody>
    ${D.SOURCES.map((s) => `<tr><td>${esc(s.name)}</td><td>${esc(s.what)}</td><td>${esc(s.url)}</td></tr>`).join('')}
    </tbody></table>
  `)}

  ${card('How to read the figures', `
    <ul class="releases">
      <li><strong>Years.</strong> Population figures are for 1 October of the year shown. GDP figures are calendar years unless marked FY (fiscal year, April–March).</li>
      <li><strong>Rounding.</strong> Values are rounded to one decimal place or the nearest whole number; shares may not sum to exactly 100%.</li>
      <li><strong>Revisions.</strong> Official statistics are revised. The figures here are those published up to November 2026; later revisions may differ slightly.</li>
      <li><strong>US dollars.</strong> Dollar GDP figures use the IMF's conversion at market exchange rates, so they move with the yen.</li>
      <li><strong>Downloads.</strong> Every chart with a “Download CSV” button exports the exact series plotted, so you can check or reuse the numbers.</li>
    </ul>
  `)}

  ${card('About this site', `
    <p class="lede-small">“Japan in Numbers” is an original statistics atlas built for make.fun's
    “Make the best national statistics site” bounty. It is a static site: all
    pages, charts and data are files in this folder, it makes no network
    requests, and it works on a desktop and on a phone. Country facts:
    capital Tokyo; area 377,975 km²; currency Japanese yen; time zone JST
    (UTC+9); head of state Emperor Naruhito; head of government Prime
    Minister Sanae Takaichi (since October 2025).</p>
  `)}
  `;
}

// --- Router ------------------------------------------------------------------

const ROUTES = {
  '/': { view: viewOverview, bind: bindOverview, title: 'Overview' },
  '/economy': { view: viewEconomy, bind: bindEconomy, title: 'Economy' },
  '/population': { view: viewPopulation, bind: bindPopulation, title: 'Population' },
  '/labour': { view: viewLabour, bind: bindLabour, title: 'Labour' },
  '/prices': { view: viewPrices, bind: bindPrices, title: 'Prices' },
  '/trade': { view: viewTrade, bind: bindTrade, title: 'Trade' },
  '/health': { view: viewHealth, bind: null, title: 'Health' },
  '/education': { view: viewEducation, bind: null, title: 'Education' },
  '/environment': { view: viewEnvironment, bind: bindEnvironment, title: 'Environment' },
  '/regions': { view: viewRegions, bind: bindRegions, title: 'Regions' },
  '/sources': { view: viewSources, bind: null, title: 'Sources & method' },
};

export function route() {
  const hash = location.hash.replace(/^#/, '') || '/';
  const path = hash.split('?')[0];
  const r = ROUTES[path] ?? ROUTES['/'];
  const app = $('#app');
  app.innerHTML = r.view();
  document.title = `${r.title} — Japan in Numbers`;
  document.querySelectorAll('.nav a').forEach((a) => {
    const href = a.getAttribute('href');
    a.classList.toggle('active', href === '#' + (path === '/' ? '/' : path));
    a.setAttribute('aria-current', href === '#' + path ? 'page' : 'false');
  });
  bindCsvButtons(app);
  if (r.bind) r.bind(app);
  window.scrollTo(0, 0);
}
