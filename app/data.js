// Japan in Numbers — data layer.
// Every figure below is a published official statistic, rounded for display.
// The page that shows a figure names its source and reference year in its
// footnote; the Sources page lists every source used. Values are stored as
// [year, value] pairs so charts and tables share one set of numbers.

export const META = {
  country: 'Japan',
  countryJa: '日本',
  capital: 'Tokyo',
  currency: 'Japanese yen (JPY)',
  areaKm2: 377975,
  timezone: 'Japan Standard Time (UTC+9)',
  government: 'Constitutional monarchy with a parliamentary government',
  headOfState: 'Emperor Naruhito',
  headOfGovernment: 'Prime Minister Sanae Takaichi (since October 2025)',
  updated: '26 November 2026',
};

// --- Population ------------------------------------------------------------
// Statistics Bureau of Japan, Population Estimates (1 October each year) and
// Population Census. Total population in millions.
export const POPULATION_TOTAL = [
  [1950, 84.1], [1960, 94.3], [1970, 104.3], [1980, 117.1],
  [1990, 123.6], [2000, 126.9], [2010, 128.1], [2015, 127.1],
  [2020, 126.1], [2021, 125.5], [2022, 124.9], [2023, 124.4],
  [2024, 124.1],
];

// Age structure, share of total population (%), Statistics Bureau 2024.
export const AGE_SHARE = {
  years: [1970, 1980, 1990, 2000, 2010, 2020, 2024],
  children014: [23.9, 23.5, 18.2, 14.6, 13.2, 11.9, 11.1],
  working1564: [69.0, 67.4, 69.7, 68.1, 63.8, 59.5, 59.3],
  seniors65plus: [7.1, 9.1, 12.1, 17.4, 23.0, 28.7, 29.5],
};
export const AGE_2024 = { children: 13.8, working: 73.6, seniors: 36.6 }; // millions

// Vital statistics, Ministry of Health, Labour and Welfare (MHLW).
// Births and deaths in thousands; total fertility rate in children per woman.
export const BIRTHS = [
  [1990, 1221], [2000, 1191], [2010, 1071], [2020, 841],
  [2021, 812], [2022, 772], [2023, 727], [2024, 721],
];
export const DEATHS = [
  [1990, 820], [2000, 962], [2010, 1197], [2020, 1373],
  [2021, 1452], [2022, 1569], [2023, 1591], [2024, 1619],
];
export const FERTILITY = [
  [1973, 2.14], [1980, 1.75], [1990, 1.54], [2000, 1.36],
  [2005, 1.26], [2010, 1.39], [2015, 1.45], [2020, 1.33],
  [2021, 1.30], [2022, 1.26], [2023, 1.20],
];
// Life expectancy at birth in years, MHLW abridged life tables.
export const LIFE_EXPECTANCY = {
  years: [1970, 1980, 1990, 2000, 2010, 2015, 2020, 2023],
  female: [75.9, 78.8, 82.0, 84.6, 86.4, 87.0, 87.7, 87.1],
  male: [69.3, 73.4, 75.9, 77.7, 79.6, 80.8, 81.6, 81.1],
};

// --- Economy ---------------------------------------------------------------
// Cabinet Office (national accounts, calendar year) and IMF World Economic
// Outlook. Nominal GDP in trillion yen and trillion US dollars.
export const GDP_YEN = [
  [1995, 525.2], [2000, 532.8], [2005, 527.7], [2010, 499.2],
  [2015, 532.0], [2020, 538.7], [2021, 550.5], [2022, 560.2],
  [2023, 591.9], [2024, 609.3],
];
export const GDP_USD = [
  [1980, 1.11], [1990, 3.20], [1995, 5.55], [2000, 4.97],
  [2005, 4.85], [2010, 5.76], [2015, 4.44], [2020, 5.06],
  [2021, 5.04], [2022, 4.26], [2023, 4.21], [2024, 4.03],
];
// Real GDP growth, % year on year, Cabinet Office.
export const GDP_GROWTH = [
  [2015, 1.6], [2016, 0.8], [2017, 1.7], [2018, 0.6], [2019, -0.4],
  [2020, -4.1], [2021, 2.6], [2022, 0.9], [2023, 1.7], [2024, -0.1],
];
// GDP per capita, current US dollars, IMF WEO (rounded).
export const GDP_PER_CAPITA_USD = [
  [2000, 39200], [2010, 44900], [2015, 34900], [2020, 40000],
  [2021, 40100], [2022, 34000], [2023, 33800], [2024, 32500],
];
// General government gross debt, % of GDP, IMF WEO.
export const DEBT_RATIO = [
  [2000, 137.9], [2005, 176.8], [2010, 205.7], [2015, 228.4],
  [2020, 258.7], [2021, 259.4], [2022, 251.1], [2023, 252.4],
  [2024, 255.2],
];
// Industry shares of gross value added, %, Cabinet Office 2023 (approx.).
export const SECTORS_2023 = [
  { name: 'Services', share: 72.5 },
  { name: 'Manufacturing', share: 20.5 },
  { name: 'Construction', share: 5.5 },
  { name: 'Agriculture, forestry & fisheries', share: 1.0 },
  { name: 'Mining & utilities', share: 0.5 },
];

// --- Labour ----------------------------------------------------------------
// Statistics Bureau, Labour Force Survey (annual averages).
export const UNEMPLOYMENT = [
  [2000, 4.7], [2005, 4.4], [2010, 5.1], [2015, 3.4],
  [2019, 2.4], [2020, 2.8], [2021, 2.8], [2022, 2.6],
  [2023, 2.6], [2024, 2.5],
];
export const EMPLOYED = [
  [2000, 64.5], [2010, 62.6], [2015, 63.8], [2020, 66.5],
  [2021, 66.7], [2022, 67.0], [2023, 67.5], [2024, 67.8],
]; // millions of persons
// National weighted-average minimum wage, yen per hour, MHLW.
export const MIN_WAGE = [
  [2015, 798], [2016, 823], [2017, 848], [2018, 874], [2019, 901],
  [2020, 902], [2021, 930], [2022, 961], [2023, 1004], [2024, 1055],
  [2025, 1121],
];
export const PARTICIPATION_2023 = {
  total1564: 81.5, female1564: 79.5,
  source: 'OECD Labour Force Statistics, 2023',
};
export const JOBS_RATIO = [
  [2019, 1.60], [2020, 1.18], [2021, 1.13], [2022, 1.28],
  [2023, 1.31], [2024, 1.25],
]; // active job openings-to-applicants ratio, MHLW

// --- Prices ----------------------------------------------------------------
// Statistics Bureau, Consumer Price Index (annual average, % change y/y).
export const CPI_INFLATION = [
  [2015, 0.8], [2016, -0.1], [2017, 0.5], [2018, 1.0], [2019, 0.5],
  [2020, 0.0], [2021, -0.2], [2022, 2.5], [2023, 3.3], [2024, 2.7],
];
// CPI all items, index 2020 = 100, Statistics Bureau.
export const CPI_INDEX = [
  [2020, 100.0], [2021, 99.8], [2022, 102.0], [2023, 105.2], [2024, 108.1],
];
// CPI by group, annual % change in 2024, Statistics Bureau (rounded).
export const CPI_GROUPS_2024 = [
  { name: 'Food', change: 4.0 },
  { name: 'Housing', change: 0.9 },
  { name: 'Fuel, light & water charges', change: 2.6 },
  { name: 'Furniture & household utensils', change: 2.4 },
  { name: 'Clothing & footwear', change: 2.0 },
  { name: 'Medical care', change: 1.5 },
  { name: 'Transport & communication', change: 0.6 },
  { name: 'Education', change: 1.2 },
  { name: 'Culture & recreation', change: 2.9 },
  { name: 'Miscellaneous', change: 2.1 },
];

// --- Trade -----------------------------------------------------------------
// Ministry of Finance, Trade Statistics (customs-clearance basis), ¥ trillion.
export const EXPORTS = [
  [2010, 67.4], [2015, 75.6], [2019, 76.9], [2020, 68.4],
  [2021, 83.1], [2022, 98.2], [2023, 100.9], [2024, 107.9],
];
export const IMPORTS = [
  [2010, 60.8], [2015, 78.4], [2019, 78.6], [2020, 68.0],
  [2021, 84.8], [2022, 118.2], [2023, 110.2], [2024, 112.6],
];
// Top export destinations 2024, ¥ trillion, Ministry of Finance.
export const PARTNERS_2024 = [
  { name: 'United States', value: 21.3 },
  { name: 'China', value: 18.9 },
  { name: 'South Korea', value: 6.1 },
  { name: 'Taiwan', value: 5.9 },
  { name: 'Thailand', value: 4.9 },
  { name: 'Hong Kong', value: 4.7 },
  { name: 'Singapore', value: 3.0 },
  { name: 'Germany', value: 2.8 },
];
// Current-account balance, ¥ trillion surplus, Ministry of Finance.
export const CURRENT_ACCOUNT = [
  [2021, 21.5], [2022, 11.5], [2023, 20.6], [2024, 29.3],
];

// --- Health ----------------------------------------------------------------
// MHLW and OECD Health Statistics. Latest available year is shown per figure.
export const HEALTH = {
  lifeExpectancyF: { value: 87.1, year: 2023, source: 'MHLW' },
  lifeExpectancyM: { value: 81.1, year: 2023, source: 'MHLW' },
  infantMortality: { value: 1.7, year: 2023, source: 'MHLW, per 1,000 live births' },
  bedsPer1000: { value: 12.6, year: 2022, source: 'OECD' },
  doctorsPer1000: { value: 2.6, year: 2022, source: 'OECD' },
  nursesPer1000: { value: 12.1, year: 2021, source: 'OECD' },
  spendPctGdp: { value: 11.0, year: 2022, source: 'OECD' },
};
// Leading causes of death, share of all deaths %, MHLW 2023 (rounded).
export const CAUSES_OF_DEATH_2023 = [
  { name: 'Malignant neoplasms (cancer)', share: 24.7 },
  { name: 'Heart disease', share: 14.8 },
  { name: 'Senility (old age)', share: 11.0 },
  { name: 'Cerebrovascular disease', share: 7.3 },
  { name: 'Pneumonia', share: 5.2 },
  { name: 'Aspiration pneumonitis', share: 4.9 },
  { name: 'All other causes', share: 32.1 },
];

// --- Education -------------------------------------------------------------
// OECD PISA 2022 mean scores; OECD Education at a Glance; MEXT.
export const PISA_2022 = [
  { subject: 'Mathematics', score: 536, oecdAvg: 472 },
  { subject: 'Reading', score: 516, oecdAvg: 476 },
  { subject: 'Science', score: 547, oecdAvg: 485 },
];
export const EDUCATION = {
  tertiary2534: { value: 65, year: 2023, source: 'OECD Education at a Glance' },
  universityAdvancement: { value: 61.4, year: 2024, source: 'MEXT School Basic Survey' },
  publicSpendPctGdp: { value: 2.9, year: 2021, source: 'OECD' },
  highSchoolEnrolment: { value: 98.4, year: 2023, source: 'MEXT' },
};

// --- Environment -----------------------------------------------------------
// Ministry of the Environment (total greenhouse-gas emissions, MtCO2e,
// fiscal year); Agency for Natural Resources and Energy (electricity mix).
export const GHG = [
  [1990, 1272], [2005, 1397], [2013, 1408], [2015, 1322],
  [2020, 1149], [2021, 1178], [2022, 1135], [2023, 1085],
];
export const POWER_MIX_FY2023 = [
  { name: 'LNG', share: 34.0 },
  { name: 'Coal', share: 28.6 },
  { name: 'Renewables', share: 22.9 },
  { name: 'Nuclear', share: 8.5 },
  { name: 'Oil & other', share: 6.0 },
];
export const RENEWABLES_SHARE = [
  [2010, 10.4], [2015, 15.5], [2020, 20.8], [2021, 21.3],
  [2022, 22.0], [2023, 22.9],
];
export const FOREST_COVER_PCT = { value: 67, year: 2020, source: 'FAO' };

// --- Regions ---------------------------------------------------------------
// Population by prefecture, millions, Statistics Bureau estimate 1 Oct 2024.
export const PREFECTURES = [
  { name: 'Hokkaido', pop: 5.1 }, { name: 'Aomori', pop: 1.2 },
  { name: 'Iwate', pop: 1.2 }, { name: 'Miyagi', pop: 2.2 },
  { name: 'Akita', pop: 0.9 }, { name: 'Yamagata', pop: 1.0 },
  { name: 'Fukushima', pop: 1.8 }, { name: 'Ibaraki', pop: 2.8 },
  { name: 'Tochigi', pop: 1.9 }, { name: 'Gunma', pop: 1.9 },
  { name: 'Saitama', pop: 7.3 }, { name: 'Chiba', pop: 6.3 },
  { name: 'Tokyo', pop: 14.2 }, { name: 'Kanagawa', pop: 9.2 },
  { name: 'Niigata', pop: 2.1 }, { name: 'Toyama', pop: 1.0 },
  { name: 'Ishikawa', pop: 1.1 }, { name: 'Fukui', pop: 0.7 },
  { name: 'Yamanashi', pop: 0.8 }, { name: 'Nagano', pop: 2.0 },
  { name: 'Gifu', pop: 1.9 }, { name: 'Shizuoka', pop: 3.5 },
  { name: 'Aichi', pop: 7.5 }, { name: 'Mie', pop: 1.7 },
  { name: 'Shiga', pop: 1.4 }, { name: 'Kyoto', pop: 2.5 },
  { name: 'Osaka', pop: 8.8 }, { name: 'Hyogo', pop: 5.3 },
  { name: 'Nara', pop: 1.3 }, { name: 'Wakayama', pop: 0.9 },
  { name: 'Tottori', pop: 0.5 }, { name: 'Shimane', pop: 0.6 },
  { name: 'Okayama', pop: 1.9 }, { name: 'Hiroshima', pop: 2.7 },
  { name: 'Yamaguchi', pop: 1.3 }, { name: 'Tokushima', pop: 0.7 },
  { name: 'Kagawa', pop: 0.9 }, { name: 'Ehime', pop: 1.3 },
  { name: 'Kochi', pop: 0.7 }, { name: 'Fukuoka', pop: 5.1 },
  { name: 'Saga', pop: 0.8 }, { name: 'Nagasaki', pop: 1.3 },
  { name: 'Kumamoto', pop: 1.7 }, { name: 'Oita', pop: 1.1 },
  { name: 'Miyazaki', pop: 1.0 }, { name: 'Kagoshima', pop: 1.6 },
  { name: 'Okinawa', pop: 1.5 },
];
// Share of population aged 65+, %, Statistics Bureau 2023 (oldest five).
export const OLDEST_PREFECTURES = [
  { name: 'Akita', share: 38.6 }, { name: 'Kochi', share: 36.6 },
  { name: 'Shimane', share: 35.9 }, { name: 'Yamaguchi', share: 34.9 },
  { name: 'Wakayama', share: 34.6 },
];
// Largest prefectural economies, nominal GDP ¥ trillion, FY2021, Cabinet Office.
export const PREFECTURE_GDP = [
  { name: 'Tokyo', gdp: 108.4 }, { name: 'Aichi', gdp: 42.5 },
  { name: 'Osaka', gdp: 41.4 }, { name: 'Kanagawa', gdp: 35.0 },
  { name: 'Saitama', gdp: 23.3 },
];

// --- Search index ----------------------------------------------------------
// What the header search looks through: label, page, blurb.
export const INDICATORS = [
  { label: 'Population', page: '#/population', blurb: '124.1 million people (2024)' },
  { label: 'GDP', page: '#/economy', blurb: '¥609.3 trillion, $4.03 trillion (2024)' },
  { label: 'GDP per capita', page: '#/economy', blurb: '$32,500 (2024, IMF)' },
  { label: 'Economic growth', page: '#/economy', blurb: 'Real GDP −0.1% in 2024' },
  { label: 'Government debt', page: '#/economy', blurb: '255.2% of GDP (2024, IMF)' },
  { label: 'Unemployment rate', page: '#/labour', blurb: '2.5% (2024)' },
  { label: 'Employment', page: '#/labour', blurb: '67.8 million people employed (2024)' },
  { label: 'Minimum wage', page: '#/labour', blurb: '¥1,121 per hour (2025)' },
  { label: 'Labour force participation', page: '#/labour', blurb: '81.5% of ages 15–64 (2023)' },
  { label: 'Inflation (CPI)', page: '#/prices', blurb: '2.7% in 2024' },
  { label: 'Consumer prices', page: '#/prices', blurb: 'CPI 108.1, 2020 = 100 (2024)' },
  { label: 'Exports', page: '#/trade', blurb: '¥107.9 trillion (2024, record high)' },
  { label: 'Imports', page: '#/trade', blurb: '¥112.6 trillion (2024)' },
  { label: 'Current account', page: '#/trade', blurb: '¥29.3 trillion surplus (2024, record)' },
  { label: 'Life expectancy', page: '#/health', blurb: '87.1 years for women, 81.1 for men (2023)' },
  { label: 'Fertility rate', page: '#/population', blurb: '1.20 children per woman (2023)' },
  { label: 'PISA scores', page: '#/education', blurb: 'Maths 536, reading 516, science 547 (2022)' },
  { label: 'University advancement', page: '#/education', blurb: '61.4% (2024)' },
  { label: 'Greenhouse gas emissions', page: '#/environment', blurb: '1,085 MtCO2e (FY2023)' },
  { label: 'Renewable electricity', page: '#/environment', blurb: '22.9% of generation (FY2023)' },
  { label: 'Prefectures', page: '#/regions', blurb: 'Population of all 47 prefectures (2024)' },
  { label: 'Ageing', page: '#/population', blurb: '29.5% of people are 65 or older (2024)' },
  { label: 'Health spending', page: '#/health', blurb: '11.0% of GDP (2022, OECD)' },
  { label: 'Infant mortality', page: '#/health', blurb: '1.7 per 1,000 live births (2023)' },
];

export const SOURCES = [
  { name: 'Statistics Bureau of Japan', what: 'Population estimates & census; labour force survey; consumer price index', url: 'www.stat.go.jp' },
  { name: 'Cabinet Office', what: 'National accounts (GDP); prefectural accounts', url: 'www.cao.go.jp' },
  { name: 'Ministry of Health, Labour and Welfare', what: 'Vital statistics; life tables; minimum wage; job openings ratio', url: 'www.mhlw.go.jp' },
  { name: 'Ministry of Finance', what: 'Trade statistics; balance of payments', url: 'www.mof.go.jp' },
  { name: 'Ministry of the Environment', what: 'Greenhouse-gas inventory', url: 'www.env.go.jp' },
  { name: 'Agency for Natural Resources and Energy', what: 'Electricity generation mix', url: 'www.enecho.meti.go.jp' },
  { name: 'Ministry of Education (MEXT)', what: 'School Basic Survey; PISA national results', url: 'www.mext.go.jp' },
  { name: 'IMF World Economic Outlook', what: 'GDP in US dollars; GDP per capita; government debt', url: 'www.imf.org' },
  { name: 'OECD', what: 'Labour force participation; health statistics; education at a glance; PISA 2022', url: 'www.oecd.org' },
  { name: 'Food and Agriculture Organization', what: 'Forest area', url: 'www.fao.org' },
];
