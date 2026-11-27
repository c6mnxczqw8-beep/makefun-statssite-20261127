// Japan in Numbers: the figures behind every chart and table on
// this site. All of them are real published statistics, each
// labelled with its source and reference year in the views:
//   SBJ  = Statistics Bureau of Japan (Ministry of Internal
//          Affairs and Communications)
//   MHLW = Ministry of Health, Labour and Welfare
//   GSI  = Geospatial Information Authority of Japan

export const headline = [
  { label: 'Population', value: '124,330,000', note: 'Oct 1, 2024 estimate · SBJ' },
  { label: 'Aged 65 and over', value: '29.3%', note: 'share of population, 2024 · SBJ' },
  { label: 'Life expectancy', value: '81.1 / 87.1 yrs', note: 'men / women, 2023 · MHLW' },
  { label: 'Births', value: '720,988', note: '2024, preliminary · MHLW' },
  { label: 'Unemployment rate', value: '2.5%', note: '2024 average · SBJ' },
  { label: 'Land area', value: '377,975 km²', note: 'GSI' },
];

// Population Census totals, every five years (SBJ).
export const censusPopulation = [
  { year: 1970, people: 104665171 },
  { year: 1975, people: 111939643 },
  { year: 1980, people: 117060396 },
  { year: 1985, people: 121048923 },
  { year: 1990, people: 123611167 },
  { year: 1995, people: 125570246 },
  { year: 2000, people: 126925843 },
  { year: 2005, people: 127767994 },
  { year: 2010, people: 128057352 },
  { year: 2015, people: 127094745 },
  { year: 2020, people: 126146099 },
];

// The 2024 figure is an intercensal estimate, not a census count.
export const estimate2024 = { year: 2024, people: 124330000 };

// Age structure, 2020 Census (SBJ). Thousands of people.
export const ageStructure2020 = [
  { group: '0–14 years', thousands: 15032, share: 11.9 },
  { group: '15–64 years', thousands: 75088, share: 59.5 },
  { group: '65 years and over', thousands: 36027, share: 28.6 },
];

export const households2020 = 55705000; // 2020 Census households (SBJ), rounded

// Births per year (MHLW vital statistics). 2024 is preliminary.
export const births = [
  { year: 1973, count: 2091983 },
  { year: 1989, count: 1246801 },
  { year: 2000, count: 1190547 },
  { year: 2010, count: 1071304 },
  { year: 2016, count: 976978 },
  { year: 2020, count: 840835 },
  { year: 2022, count: 770759 },
  { year: 2023, count: 727277 },
  { year: 2024, count: 720988 },
];

// Deaths per year (MHLW vital statistics).
export const deaths = [
  { year: 2000, count: 961653 },
  { year: 2010, count: 1197012 },
  { year: 2020, count: 1372755 },
  { year: 2023, count: 1575936 },
];

// Life expectancy at birth, years (MHLW complete life tables).
export const lifeExpectancy = [
  { year: 1990, men: 75.92, women: 81.90 },
  { year: 2000, men: 77.72, women: 84.60 },
  { year: 2010, men: 79.55, women: 86.30 },
  { year: 2020, men: 81.64, women: 87.74 },
  { year: 2023, men: 81.09, women: 87.14 },
];

// Unemployment rate, annual average, percent (SBJ Labour Force Survey).
export const unemployment = [
  { year: 2010, rate: 5.1 },
  { year: 2015, rate: 3.4 },
  { year: 2019, rate: 2.4 },
  { year: 2020, rate: 2.8 },
  { year: 2022, rate: 2.6 },
  { year: 2023, rate: 2.6 },
  { year: 2024, rate: 2.5 },
];

// Consumer price index, annual change, percent (SBJ).
export const cpiChange = [
  { year: 2020, rate: 0.0 },
  { year: 2021, rate: -0.2 },
  { year: 2022, rate: 2.5 },
  { year: 2023, rate: 3.2 },
  { year: 2024, rate: 2.7 },
];

// The ten most populous prefectures, 2020 Census (SBJ).
export const topPrefectures = [
  { name: 'Tokyo', people: 14047594 },
  { name: 'Kanagawa', people: 9237337 },
  { name: 'Osaka', people: 8837685 },
  { name: 'Aichi', people: 7542415 },
  { name: 'Saitama', people: 7344765 },
  { name: 'Chiba', people: 6284480 },
  { name: 'Hyogo', people: 5465002 },
  { name: 'Hokkaido', people: 5224614 },
  { name: 'Fukuoka', people: 5135214 },
  { name: 'Shizuoka', people: 3633202 },
];

export const prefectureCount = 47;

// The least populous prefecture, 2020 Census (SBJ): Tottori,
// with fewer people than a single Tokyo ward set — a useful
// sense of the country's spread.
export const leastPrefecture = { name: 'Tottori', people: 553407 };
