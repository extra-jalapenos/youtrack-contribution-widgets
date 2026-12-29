import assert from "node:assert/strict";
import { test } from "node:test";
import { timeDay } from "d3";

import { evaluateFromPOV } from "./processingData.ts";
import { colorScaleContributionCategorical } from "./colorScales.ts";

const point = (authorId: string, minutes: number, day: number) =>
    ({ authorId, minutes, date: timeDay.floor(new Date(2026, 11, day)) });

const points = [
    point("a", 60, 1), point("b", 30, 1), point("c", 10, 1),
    point("a", 5, 2), point("b", 50, 2),
];

test("contribution differs per perspective person", () => {
    for (const id of ["a", "b", "c"]) {
        const result = evaluateFromPOV(id, points, timeDay);
        console.log(id, result.map(r => `${r.minutes}/${r.totalMinutes} c=${r.contribution.toFixed(2)} ${colorScaleContributionCategorical(r.contribution)}`));
    }
    const a = evaluateFromPOV("a", points, timeDay).map(r => r.contribution);
    const b = evaluateFromPOV("b", points, timeDay).map(r => r.contribution);
    assert.notDeepEqual(a, b);
});
