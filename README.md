# Meqyas — مقياس

A desktop unit converter for length, weight, area, time and temperature. Built with Electron, so it runs as its own window, not in a browser tab.

## What it does

- Five kinds of unit: length, weight, area, time and temperature.
- Pick the two units, type a number, and the answer appears big and clear, with the same value listed against every other unit of that kind.
- One button swaps the two units.
- Egyptian units are in there next to the usual ones: فدان and قيراط for area.
- Temperature has its own formulas, everything else converts through the base unit and is rounded to six significant figures so float drift never shows.

## Built with

Electron and plain JavaScript. The rules live in `lib/meqyas.js` as a normal CommonJS module with no Electron in it, so they run under `node --test`.

```
package.json              electron app, npm start, npm test
main.js                   the window, plus a SHOT hook that saves a picture of it
index.html                the interface, right to left
lib/meqyas.js             the units and the conversion rules
test/meqyas.test.js       tests for the rules
```

## Running it

```
npm install
npm start
npm test
```

To save a picture of the window:

```
SHOT=/tmp/meqyas.png npm start
```
