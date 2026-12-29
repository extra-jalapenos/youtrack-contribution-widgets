import { timeDay, timeMonday } from "d3-time";

export type Timeframe = { from: Date; to: Date };

// outer margins of the tile plot (px); shared between the plot and the width-fitting logic.
// right is 0: the scrolling svg is drawn edge to edge (the band scale has its own outer padding)
export const TILE_MARGINS = { left: 40, top: 0, bottom: 10, right: 0 };

// the plot has one band per weekday with scaleBand().padding(TILE_PADDING)
export const TILE_PADDING = 0.2;
const WEEKDAY_COUNT = 7;

/** Pixel step (tile + gap) of the plot, which is fixed by the available height. */
export const tileStep = (height: number): number => {
    const canvasHeight = height - TILE_MARGINS.top - TILE_MARGINS.bottom;
    // same formula as d3's scaleBand with equal inner and outer padding
    return canvasHeight / (WEEKDAY_COUNT + TILE_PADDING);
};

/** Number of whole week columns that fit into the scrolling area for the given widget width. */
export const weeksThatFit = (width: number, height: number): number => {
    const step = tileStep(height);
    const visibleWidth = width - TILE_MARGINS.left - TILE_MARGINS.right;
    if (!(step > 0) || !(visibleWidth > 0)) {
        return 0;
    }
    return Math.floor(visibleWidth / step);
};

/**
 * Extends the picked timeframe backwards so that its week columns fill the given width.
 * A picked timeframe that is already longer than the width is returned unchanged
 * (the plot then scrolls horizontally).
 */
export const fitTimeframeToWidth = (picked: Timeframe, width: number, height: number): Timeframe => {
    const weeks = weeksThatFit(width, height);
    if (weeks < 1) {
        return picked;
    }
    const widthFrom = timeMonday.offset(timeMonday.floor(timeDay.floor(picked.to)), -(weeks - 1));
    return widthFrom < picked.from ? { from: widthFrom, to: picked.to } : picked;
};
