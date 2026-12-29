import assert from "node:assert/strict";
import { test } from "node:test";

import { colorScaleContributionLinear, contributionLabels } from "./constants.ts";
import { colorScaleContributionCategorical, contributionLabelScale } from "./colorScales.ts";

const labels = contributionLabels.en;
const bandColor = (i: number) => colorScaleContributionLinear(i / (labels.length - 1));

// contribution value -> expected band index (0 = first label)
const cases: [number, number][] = [
    [0, 0], [0.1, 0], [0.19, 0],
    [0.2, 1], [0.39, 1],
    [0.4, 2], [0.5, 2], [0.59, 2],
    [0.6, 3], [0.79, 3],
    [0.8, 4], [0.9, 4], [1, 4],
];

test("categorical color scale returns a defined color for every input", () => {
    for (const [value] of cases) {
        const result = colorScaleContributionCategorical(value);
        console.log(value, "->", result, "|", contributionLabelScale(value));
        assert.ok(result, `no color for ${value}`);
    }
});

test("categorical color scale picks the band color matching the label band", () => {
    for (const [value, band] of cases) {
        assert.equal(colorScaleContributionCategorical(value), bandColor(band), `color for ${value}`);
        assert.equal(contributionLabelScale(value), labels[band], `label for ${value}`);
    }
});

test("different bands give different colors", () => {
    const colors = new Set(cases.map(([value]) => colorScaleContributionCategorical(value)));
    assert.equal(colors.size, labels.length);
});
