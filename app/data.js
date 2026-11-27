// NusaLens data: real, sourced figures about Indonesia, all from BPS
// (Statistics Indonesia) publications and releases. Every figure carries
// its source and year; nothing here is estimated or invented.

export const SITE = {
  name: "NusaLens",
  tagline: "Indonesia in Numbers",
  country: "Indonesia",
  updated: "November 2026",
  sourceNote: "All figures: BPS — Statistics Indonesia, unless noted otherwise.",
};

export const TOPICS = [
  {
    id: "population",
    title: "Population",
    blurb: "How many people live in Indonesia, and how fast the count grows.",
    accent: "#0b5563",
  },
  {
    id: "economy",
    title: "Economy",
    blurb: "The size of the economy, how fast it grows, and what it earns abroad.",
    accent: "#7a4a12",
  },
  {
    id: "prices",
    title: "Prices",
    blurb: "Inflation: how fast consumer prices rise, month by month.",
    accent: "#8a2f2f",
  },
  {
    id: "labour",
    title: "Labour",
    blurb: "Who works, who looks for work, and how work is organised.",
    accent: "#2f5d3a",
  },
  {
    id: "poverty",
    title: "Poverty & Inequality",
    blurb: "How many people live below the poverty line, and how income is shared.",
    accent: "#5b3a75",
  },
  {
    id: "human",
    title: "Human Development",
    blurb: "Health, schooling and living standards, summed up in one index.",
    accent: "#1d4e7a",
  },
];

// value: display string. num: numeric value for sorting. unit: short unit.
// trend: { kind: "bar" | "line", labels: [...], values: [...], note: "..." }
export const INDICATORS = [
  // ---- Population ----
  {
    id: "population-2024",
    name: "Total population",
    topic: "population",
    value: "283.49 million",
    num: 283.49,
    unit: "million people",
    year: 2024,
    source: "BPS — Statistics Indonesia",
    definition:
      "The mid-year population estimate for Indonesia in 2024, counting every resident.",
    note: "Up 0.82% on 2023.",
    trend: {
      kind: "bar",
      labels: ["Dukcapil Jun 2024", "BPS 2024", "SUPAS 2025"],
      values: [282.48, 283.49, 284.67],
      unit: "million",
      note: "Three counts from three sources: the civil registry (Dukcapil), the BPS mid-year estimate, and the 2025 Intercensal Population Survey (SUPAS).",
    },
  },
  {
    id: "population-growth",
    name: "Population growth",
    topic: "population",
    value: "+0.82%",
    num: 0.82,
    unit: "% per year",
    year: 2024,
    source: "BPS — Statistics Indonesia",
    definition:
      "The annual growth rate of the population in 2024. SUPAS 2025 puts the more recent rate at 1.08% a year.",
    note: "SUPAS 2025: +1.08% per year.",
    trend: {
      kind: "bar",
      labels: ["2024", "SUPAS 2025"],
      values: [0.82, 1.08],
      unit: "%",
      note: "Annual population growth, 2024 estimate and the 2025 SUPAS figure.",
    },
  },
  {
    id: "dukcapil-count",
    name: "Registered residents (Dukcapil)",
    topic: "population",
    value: "282,477,584",
    num: 282477584,
    unit: "people",
    year: 2024,
    source: "Dukcapil, Ministry of Home Affairs",
    definition:
      "People recorded in the civil registry (Dukcapil) as of June 2024. The registry count sits just below the BPS mid-year estimate of 283.49 million.",
    note: "June 2024 registry count.",
    trend: null,
  },
  {
    id: "supas-2025",
    name: "Population (SUPAS 2025)",
    topic: "population",
    value: "284.67 million",
    num: 284.67,
    unit: "million people",
    year: 2025,
    source: "BPS — SUPAS 2025",
    definition:
      "The 2025 Intercensal Population Survey (SUPAS) count: 284.67 million people, growing 1.08% a year.",
    note: "Intercensal survey, 2025.",
    trend: null,
  },

  // ---- Economy ----
  {
    id: "gdp-nominal-2024",
    name: "Gross domestic product",
    topic: "economy",
    value: "Rp22,139.0 trillion",
    num: 22139.0,
    unit: "Rp trillion",
    year: 2024,
    source: "BPS — Statistics Indonesia",
    definition:
      "Nominal GDP at current prices: the market value of all goods and services produced in Indonesia in 2024.",
    note: "2025: Rp23,821.1 trillion.",
    trend: {
      kind: "bar",
      labels: ["2022", "2023", "2024", "2025"],
      values: [19588.5, 20892.3, 22139.0, 23821.1],
      unit: "Rp trillion",
      note: "Nominal GDP at current prices, 2022–2025.",
    },
  },
  {
    id: "gdp-growth-2024",
    name: "Economic growth",
    topic: "economy",
    value: "+5.03%",
    num: 5.03,
    unit: "% per year",
    year: 2024,
    source: "BPS — Statistics Indonesia",
    definition:
      "Real GDP growth in 2024: the economy expanded 5.03% on the year before, after 5.05% in 2023 and 5.31% in 2022.",
    note: "2025: +5.11%. 2020: −2.07%.",
    trend: {
      kind: "bar",
      labels: ["2020", "2022", "2023", "2024", "2025"],
      values: [-2.07, 5.31, 5.05, 5.03, 5.11],
      unit: "%",
      note: "Real GDP growth by year. 2020 is the pandemic contraction; 2021 is not shown.",
    },
  },
  {
    id: "gdp-per-capita",
    name: "GDP per capita",
    topic: "economy",
    value: "Rp78.6 million",
    num: 78.6,
    unit: "Rp million",
    year: 2024,
    source: "BPS — Statistics Indonesia",
    definition:
      "GDP per person in 2024: Rp78.6 million, or US$4,960.3 at the year's exchange rate.",
    note: "US$4,960.3 per person.",
    trend: null,
  },
  {
    id: "exports-dec-2024",
    name: "Exports (December 2024)",
    topic: "economy",
    value: "US$23.46 billion",
    num: 23.46,
    unit: "US$ billion",
    year: 2024,
    source: "BPS — Statistics Indonesia",
    definition:
      "The value of goods exported in December 2024: US$23.46 billion in a single month.",
    note: "December 2024, one month.",
    trend: null,
  },

  // ---- Prices ----
  {
    id: "inflation-dec-2024",
    name: "Inflation (year on year)",
    topic: "prices",
    value: "1.57%",
    num: 1.57,
    unit: "% yoy",
    year: 2024,
    source: "BPS — Statistics Indonesia",
    definition:
      "Consumer prices in December 2024 stood 1.57% above December 2023. Inflation peaked at 3.05% in March 2024 before easing through the year.",
    note: "December 2023: 2.61%. Peak, March 2024: 3.05%.",
    trend: {
      kind: "line",
      labels: ["Dec 2023", "Mar 2024", "Dec 2024"],
      values: [2.61, 3.05, 1.57],
      unit: "% yoy",
      note: "Year-on-year consumer price inflation at three points: December 2023, the March 2024 peak, and December 2024.",
    },
  },

  // ---- Labour ----
  {
    id: "unemployment-aug-2024",
    name: "Unemployment rate (TPT)",
    topic: "labour",
    value: "4.91%",
    num: 4.91,
    unit: "% of labour force",
    year: 2024,
    source: "BPS — Statistics Indonesia",
    definition:
      "The open unemployment rate (TPT) in August 2024: 4.91% of the labour force, down from 5.32% in August 2023.",
    note: "August 2023: 5.32%.",
    trend: {
      kind: "bar",
      labels: ["Aug 2023", "Aug 2024"],
      values: [5.32, 4.91],
      unit: "%",
      note: "Open unemployment rate, August 2023 vs August 2024.",
    },
  },
  {
    id: "labour-force",
    name: "Labour force",
    topic: "labour",
    value: "152.11 million",
    num: 152.11,
    unit: "million people",
    year: 2024,
    source: "BPS — Statistics Indonesia",
    definition:
      "People aged 15 and over who work or look for work, August 2024: 152.11 million, out of 215.37 million of working age.",
    note: "August 2024.",
    trend: null,
  },
  {
    id: "employed",
    name: "People in work",
    topic: "labour",
    value: "144.64 million",
    num: 144.64,
    unit: "million people",
    year: 2024,
    source: "BPS — Statistics Indonesia",
    definition:
      "People in employment in August 2024: 144.64 million of the 152.11 million in the labour force.",
    note: "August 2024.",
    trend: null,
  },
  {
    id: "unemployed-count",
    name: "People out of work",
    topic: "labour",
    value: "7.47 million",
    num: 7.47,
    unit: "million people",
    year: 2024,
    source: "BPS — Statistics Indonesia",
    definition:
      "People in the labour force without work in August 2024: 7.47 million — the 4.91% behind the unemployment rate.",
    note: "August 2024.",
    trend: null,
  },
  {
    id: "working-age",
    name: "Working-age population",
    topic: "labour",
    value: "215.37 million",
    num: 215.37,
    unit: "million people",
    year: 2024,
    source: "BPS — Statistics Indonesia",
    definition:
      "Everyone aged 15 and over, August 2024: 215.37 million people, of whom 152.11 million are in the labour force.",
    note: "August 2024.",
    trend: null,
  },
  {
    id: "informal-work",
    name: "Informal employment",
    topic: "labour",
    value: "57.95%",
    num: 57.95,
    unit: "% of workers",
    year: 2024,
    source: "BPS — Statistics Indonesia",
    definition:
      "More than half of all workers — 57.95%, or 83.83 million people — work informally, outside formal contracts and protections.",
    note: "83.83 million people.",
    trend: {
      kind: "donut",
      labels: ["Informal", "Formal"],
      values: [57.95, 42.05],
      unit: "%",
      note: "Share of workers in informal vs formal work, August 2024.",
    },
  },

  // ---- Poverty & inequality ----
  {
    id: "poverty-mar-2024",
    name: "Poverty rate",
    topic: "poverty",
    value: "9.03%",
    num: 9.03,
    unit: "% of population",
    year: 2024,
    source: "BPS — Statistics Indonesia",
    definition:
      "In March 2024, 9.03% of Indonesians — 25.22 million people — lived below the poverty line, the lowest March figure in five years.",
    note: "25.22 million people.",
    trend: {
      kind: "line",
      labels: ["Mar 2020", "Mar 2021", "Mar 2022", "Mar 2023", "Mar 2024"],
      values: [9.78, 10.14, 9.54, 9.36, 9.03],
      unit: "%",
      note: "Poverty rate each March, 2020–2024. The 2021 rise is the pandemic year.",
    },
  },
  {
    id: "poverty-line",
    name: "Poverty line",
    topic: "poverty",
    value: "Rp582,932",
    num: 582932,
    unit: "Rp / person / month",
    year: 2024,
    source: "BPS — Statistics Indonesia",
    definition:
      "The March 2024 poverty line: Rp582,932 per person per month. It is higher in cities (Rp601,871) than in villages (Rp556,874).",
    note: "Urban Rp601,871 · Rural Rp556,874.",
    trend: null,
  },
  {
    id: "urban-poverty",
    name: "Urban poverty rate",
    topic: "poverty",
    value: "7.09%",
    num: 7.09,
    unit: "% of urban population",
    year: 2024,
    source: "BPS — Statistics Indonesia",
    definition:
      "Poverty in urban areas in March 2024: 7.09%, below the national rate of 9.03%.",
    note: "March 2024.",
    trend: null,
  },
  {
    id: "gini-mar-2024",
    name: "Gini ratio",
    topic: "poverty",
    value: "0.379",
    num: 0.379,
    unit: "0–1 scale",
    year: 2024,
    source: "BPS — Statistics Indonesia",
    definition:
      "The Gini ratio measures income inequality from 0 (everyone equal) to 1. In March 2024 it was 0.379, down from 0.388 in 2023.",
    note: "March 2023: 0.388.",
    trend: {
      kind: "line",
      labels: ["2017", "2018", "2019", "2020", "2021", "2022", "2023", "2024"],
      values: [0.393, 0.389, 0.382, 0.381, 0.384, 0.384, 0.388, 0.379],
      unit: "Gini",
      note: "Gini ratio, March each year, 2017–2024. Lower means more equal.",
    },
  },

  // ---- Human development ----
  {
    id: "hdi-2024",
    name: "Human Development Index",
    topic: "human",
    value: "75.02",
    num: 75.02,
    unit: "0–100 scale",
    year: 2024,
    source: "BPS — Statistics Indonesia",
    definition:
      "The Human Development Index (IPM) combines health, schooling and living standards. Indonesia scored 75.02 in 2024, up from 74.39 in 2023, and 75.90 in 2025.",
    note: "2025: 75.90.",
    trend: {
      kind: "line",
      labels: ["2020", "2022", "2023", "2024", "2025"],
      values: [72.81, 73.77, 74.39, 75.02, 75.9],
      unit: "HDI",
      note: "Human Development Index, 2020–2025. 2021 is not shown.",
    },
  },
  {
    id: "life-expectancy",
    name: "Life expectancy at birth",
    topic: "human",
    value: "74.15 years",
    num: 74.15,
    unit: "years",
    year: 2024,
    source: "BPS — Statistics Indonesia",
    definition:
      "A newborn in 2024 could expect to live 74.15 years — one of the three parts of the Human Development Index.",
    note: "2024 (UHH).",
    trend: null,
  },
  {
    id: "expected-schooling",
    name: "Expected years of schooling",
    topic: "human",
    value: "13.21 years",
    num: 13.21,
    unit: "years",
    year: 2024,
    source: "BPS — Statistics Indonesia",
    definition:
      "A child starting school in 2024 could expect 13.21 years of schooling (HLS) — the second part of the Human Development Index.",
    note: "2024 (HLS).",
    trend: null,
  },
  {
    id: "mean-schooling",
    name: "Mean years of schooling",
    topic: "human",
    value: "8.85 years",
    num: 8.85,
    unit: "years",
    year: 2024,
    source: "BPS — Statistics Indonesia",
    definition:
      "Adults aged 25 and over had, on average, 8.85 years of schooling in 2024 (RLS) — the third part of the Human Development Index.",
    note: "2024 (RLS).",
    trend: null,
  },
  {
    id: "real-expenditure",
    name: "Real expenditure per capita",
    topic: "human",
    value: "Rp12.34 million",
    num: 12.34,
    unit: "Rp million / year",
    year: 2024,
    source: "BPS — Statistics Indonesia",
    definition:
      "Adjusted real expenditure per person in 2024: Rp12.34 million a year — the living-standards part of the Human Development Index.",
    note: "2024, per person per year.",
    trend: null,
  },
];

export function topicOf(id) {
  return TOPICS.find((t) => t.id === id);
}

export function indicatorById(id) {
  return INDICATORS.find((x) => x.id === id);
}

export function indicatorsOf(topicId) {
  return INDICATORS.filter((x) => x.topic === topicId);
}
