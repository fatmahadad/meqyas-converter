'use strict';

const test = require('node:test');
const assert = require('node:assert');
const { convert, unitsOf, categories, labelOf, categoryLabel, tidy } = require('../lib/meqyas');

test('length converts through the base unit', () => {
  assert.strictEqual(convert('length', 'kilometer', 'meter', 1), 1000);
  assert.strictEqual(convert('length', 'meter', 'centimeter', 2.5), 250);
  assert.strictEqual(convert('length', 'mile', 'kilometer', 1), 1.60934);
});

test('weight converts through the base unit', () => {
  assert.strictEqual(convert('weight', 'kilogram', 'gram', 2), 2000);
  assert.strictEqual(convert('weight', 'ton', 'kilogram', 1), 1000);
  assert.strictEqual(convert('weight', 'pound', 'kilogram', 1), 0.453592);
});

test('area converts through the base unit', () => {
  assert.strictEqual(convert('area', 'feddan', 'qirat', 1), 24);
  assert.strictEqual(convert('area', 'kilometer2', 'meter2', 1), 1000000);
});

test('time converts through the base unit', () => {
  assert.strictEqual(convert('time', 'hour', 'minute', 1), 60);
  assert.strictEqual(convert('time', 'day', 'hour', 2), 48);
  assert.strictEqual(convert('time', 'week', 'day', 1), 7);
});

test('temperature uses its own formulas', () => {
  assert.strictEqual(convert('temperature', 'celsius', 'fahrenheit', 100), 212);
  assert.strictEqual(convert('temperature', 'fahrenheit', 'celsius', 32), 0);
  assert.strictEqual(convert('temperature', 'celsius', 'kelvin', 0), 273.15);
  assert.strictEqual(convert('temperature', 'kelvin', 'celsius', 300), 26.85);
});

test('a unit converts to itself unchanged', () => {
  assert.strictEqual(convert('length', 'meter', 'meter', 12.5), 12.5);
  assert.strictEqual(convert('temperature', 'fahrenheit', 'fahrenheit', 70), 70);
});

test('an unknown category or unit comes back as null', () => {
  assert.strictEqual(convert('speed', 'meter', 'meter', 1), null);
  assert.strictEqual(convert('length', 'parsec', 'meter', 1), null);
  assert.strictEqual(convert('length', 'meter', 'parsec', 1), null);
});

test('a value that is not a number comes back as null', () => {
  assert.strictEqual(convert('length', 'meter', 'foot', 'abc'), null);
  assert.strictEqual(convert('length', 'meter', 'foot', NaN), null);
});

test('numbers are tidied so float drift does not show', () => {
  assert.strictEqual(tidy(0.30000000000000004), 0.3);
  assert.strictEqual(tidy(1 / 3), 0.333333);
  assert.strictEqual(tidy(0), 0);
});

test('the lists describe what is there', () => {
  assert.deepStrictEqual(categories(), ['length', 'weight', 'area', 'time', 'temperature']);
  assert.ok(unitsOf('length').includes('mile'));
  assert.deepStrictEqual(unitsOf('speed'), []);
  assert.strictEqual(labelOf('weight', 'kilogram'), 'كيلو');
  assert.strictEqual(labelOf('weight', 'stone'), '');
  assert.strictEqual(categoryLabel('time'), 'وقت');
});
