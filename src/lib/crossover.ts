/**
 * The moving average crossover, as drawn by CrossoverChart.
 *
 * Shared by the build (which renders the first frame as static SVG) and the
 * browser (which redraws it when the windows change), so the two can never
 * disagree. It draws signals only. Returns and drawdowns quoted on the site
 * come from the engine's own published results, not from here.
 */

export interface Series {
  readonly from: string;
  readonly to: string;
  /** Closes before `from`, so the longest average exists on day one. */
  readonly warmup: number;
  /** First trading day of each year, as an offset from `from`. */
  readonly years: Readonly<Record<string, number>>;
  readonly close: readonly number[];
}

export const W = 1200;
export const H = 440;
const PAD = 14;

/** One point per trading week. Finer than that is below a pixel anyway. */
const STEP = 5;

function sma(close: readonly number[], n: number, warmup: number): number[] {
  const out: number[] = [];
  let sum = 0;
  for (let i = warmup - n + 1; i <= warmup; i++) sum += close[i];
  for (let i = warmup; i < close.length; i++) {
    if (i > warmup) sum += close[i] - close[i - n];
    out.push(sum / n);
  }
  return out;
}

export interface Drawing {
  readonly price: string;
  readonly short: string;
  readonly long: string;
  /** Spans where the short average is above the long one. */
  readonly held: string;
  readonly entries: number;
  readonly heldShare: number;
}

export function draw(series: Series, shortN: number, longN: number): Drawing {
  const { close, warmup } = series;
  const price = close.slice(warmup);
  const days = price.length;
  const s = sma(close, shortN, warmup);
  const l = sma(close, longN, warmup);

  /* Log scale: equal vertical distances are equal percentage moves. */
  const lo = Math.log(Math.min(...price));
  const hi = Math.log(Math.max(...price));
  const x = (i: number) => (i / (days - 1)) * W;
  const y = (v: number) => H - PAD - ((Math.log(v) - lo) / (hi - lo)) * (H - 2 * PAD);

  const path = (values: readonly number[]) => {
    let d = '';
    for (let i = 0; i < days; i += STEP) {
      d += `${d ? 'L' : 'M'}${x(i).toFixed(1)} ${y(values[i]).toFixed(1)}`;
    }
    return `${d}L${W} ${y(values[days - 1]).toFixed(1)}`;
  };

  let held = '';
  let entries = 0;
  let heldDays = 0;
  let start = -1;
  for (let i = 0; i <= days; i++) {
    const isLong = i < days && s[i] > l[i];
    if (isLong) heldDays++;
    if (isLong && start < 0) {
      start = i;
      entries++;
    } else if (!isLong && start >= 0) {
      const x0 = x(start);
      const x1 = x(Math.min(i, days - 1));
      held += `M${x0.toFixed(1)} 0H${x1.toFixed(1)}V${H}H${x0.toFixed(1)}Z`;
      start = -1;
    }
  }

  return {
    price: path(price),
    short: path(s),
    long: path(l),
    held,
    entries,
    heldShare: heldDays / days,
  };
}
