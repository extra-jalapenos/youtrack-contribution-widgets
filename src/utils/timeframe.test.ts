import assert from "node:assert/strict";
import { test } from "node:test";
import { timeMondays } from "d3-time";

import { fitTimeframeToWidth, tileStep, TILE_MARGINS, weeksThatFit } from "./timeframe.ts";

const HEIGHT = 182; // canvas 172 -> step 172 / 7.2
const step = tileStep(HEIGHT);
const widthFor = (weeks: number) => TILE_MARGINS.left + TILE_MARGINS.right + weeks * step + 1;

const weekColumns = ({ from, to }: { from: Date; to: Date }) => timeMondays(from, to).length;

test("weeksThatFit is 0 before the widget is measured", () => {
    assert.equal(weeksThatFit(0, 0), 0);
    assert.equal(weeksThatFit(100, 0), 0);
});

test("weeksThatFit rounds down to whole weeks", () => {
    assert.equal(weeksThatFit(widthFor(10), HEIGHT), 10);
});

test("a short picked range is extended backwards to fill the width", () => {
    const picked = { from: new Date(2026, 11, 14), to: new Date(2026, 11, 23) }; // Wed
    const fitted = fitTimeframeToWidth(picked, widthFor(12), HEIGHT);
    assert.equal(fitted.to, picked.to);
    assert.ok(fitted.from < picked.from);
    assert.equal(weekColumns(fitted), 12);
});

test("a picked range longer than the width is kept (plot scrolls)", () => {
    const picked = { from: new Date(2026, 0, 1), to: new Date(2026, 11, 23) };
    assert.equal(fitTimeframeToWidth(picked, widthFor(12), HEIGHT), picked);
});

test("an unmeasured widget keeps the picked range", () => {
    const picked = { from: new Date(2026, 11, 14), to: new Date(2026, 11, 23) };
    assert.equal(fitTimeframeToWidth(picked, 0, 0), picked);
});
