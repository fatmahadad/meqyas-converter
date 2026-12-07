'use strict';

// The conversion rules: every unit is a factor against its category's base
// unit, except temperature, which is handled by its own formulas.

const UNITS = {
  length: {
    label: 'طول',
    base: 'meter',
    units: {
      meter: { label: 'متر', factor: 1 },
      kilometer: { label: 'كيلومتر', factor: 1000 },
      centimeter: { label: 'سنتيمتر', factor: 0.01 },
      millimeter: { label: 'مليمتر', factor: 0.001 },
      mile: { label: 'ميل', factor: 1609.344 },
      inch: { label: 'بوصة', factor: 0.0254 },
      foot: { label: 'قدم', factor: 0.3048 },
    },
  },
  weight: {
    label: 'وزن',
    base: 'gram',
    units: {
      gram: { label: 'جرام', factor: 1 },
      kilogram: { label: 'كيلو', factor: 1000 },
      ton: { label: 'طن', factor: 1000000 },
      pound: { label: 'رطل', factor: 453.59237 },
      ounce: { label: 'أونصة', factor: 28.349523125 },
    },
  },
  area: {
    label: 'مساحة',
    base: 'meter2',
    units: {
      meter2: { label: 'متر مربع', factor: 1 },
      kilometer2: { label: 'كيلومتر مربع', factor: 1000000 },
      feddan: { label: 'فدان', factor: 4200.83 },
      acre: { label: 'أكر', factor: 4046.8564224 },
      qirat: { label: 'قيراط', factor: 4200.83 / 24 },
    },
  },
  time: {
    label: 'وقت',
    base: 'second',
    units: {
      second: { label: 'ثانية', factor: 1 },
      minute: { label: 'دقيقة', factor: 60 },
      hour: { label: 'ساعة', factor: 3600 },
      day: { label: 'يوم', factor: 86400 },
      week: { label: 'أسبوع', factor: 604800 },
    },
  },
  temperature: {
    label: 'حرارة',
    base: 'celsius',
    units: {
      celsius: { label: 'مئوية', factor: 1 },
      fahrenheit: { label: 'فهرنهايت', factor: 1 },
      kelvin: { label: 'كلفن', factor: 1 },
    },
  },
};

function categories() {
  return Object.keys(UNITS);
}

function unitsOf(category) {
  const group = UNITS[category];
  if (!group) return [];
  return Object.keys(group.units);
}

function toCelsius(category, unit, value) {
  if (unit === 'celsius') return value;
  if (unit === 'fahrenheit') return (value - 32) * (5 / 9);
  return value - 273.15;
}

function fromCelsius(unit, celsius) {
  if (unit === 'celsius') return celsius;
  if (unit === 'fahrenheit') return celsius * (9 / 5) + 32;
  return celsius + 273.15;
}

// Rounds to 6 significant figures so 0.1 + 0.2 style drift never shows up.
function tidy(value) {
  if (!Number.isFinite(value)) return value;
  if (value === 0) return 0;
  return Number(value.toPrecision(6));
}

// Returns the converted number, or null when the category or unit is unknown.
function convert(category, from, to, value) {
  const group = UNITS[category];
  if (!group) return null;
  if (!group.units[from] || !group.units[to]) return null;
  const amount = Number(value);
  if (!Number.isFinite(amount)) return null;
  if (category === 'temperature') {
    return tidy(fromCelsius(to, toCelsius(category, from, amount)));
  }
  const base = amount * group.units[from].factor;
  return tidy(base / group.units[to].factor);
}

function labelOf(category, unit) {
  const group = UNITS[category];
  if (!group || !group.units[unit]) return '';
  return group.units[unit].label;
}

function categoryLabel(category) {
  const group = UNITS[category];
  return group ? group.label : '';
}

const api = { UNITS, categories, unitsOf, convert, labelOf, categoryLabel, tidy };

// Works both ways: require() from the Electron renderer and node tests, or a
// plain <script> tag on the published preview page.
if (typeof module !== 'undefined' && module.exports) module.exports = api;
if (typeof window !== 'undefined') window.meqyas = api;
