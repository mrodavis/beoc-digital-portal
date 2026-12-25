/**
 * Writes public/paper-trading/real-prices.json for the Paper Trading Lab.
 * Runs before every build (see "prebuild" in package.json).
 *
 *   MARKETSTACK_ACCESS_KEY set   real past prices from Marketstack
 *   no key, production           no file: the lab offers invented companies only
 *   no key, anywhere else        random test data, labeled as test data in the lab
 *
 * The file is git-ignored on purpose. This repository is public, and committing
 * licensed prices to it would hand the data to anyone.
 */
import { mkdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const OUT = join(dirname(fileURLToPath(import.meta.url)), "../public/paper-trading/real-prices.json");
const FROM = "2016-12-19";
const TO = "2025-01-10";
/** Keep in step with REAL_LIST in public/paper-trading/lab.html. */
export const SYMBOLS = ["WMT", "ED", "CVS", "JPM", "UPS", "AAPL", "NVDA", "NFLX", "TSLA", "F", "VTI", "BND", "AOA", "XLK", "ARKK"];
const INDEX = "VTI";

/**
 * Turns raw daily rows into split-adjusted closes and dividends on one shared
 * list of trading days. rows: { symbol, date: "YYYY-MM-DD", close, split, dividend }
 */
export function shape(rows, source) {
  const by = Object.fromEntries(SYMBOLS.map((s) => [s, new Map()]));
  for (const r of rows) by[r.symbol]?.set(r.date, r);
  const dates = [...by[INDEX].keys()].sort();
  if (dates.length < 1900) throw new Error(`only ${dates.length} trading days for ${INDEX}`);
  const symbols = {};
  for (const s of SYMBOLS) {
    const c = new Array(dates.length);
    const d = {};
    let later = 1; // product of all splits after this day
    let missing = 0;
    for (let i = dates.length - 1; i >= 0; i--) {
      const r = by[s].get(dates[i]);
      if (!r || !(r.close > 0)) {
        c[i] = null;
        missing++;
        continue;
      }
      c[i] = +(r.close / later).toFixed(2);
      if (r.dividend > 0) d[i] = +(r.dividend / later).toFixed(4);
      if (r.split > 0 && r.split !== 1) later *= r.split;
    }
    if (c[0] == null || missing > 10) throw new Error(`${s} is missing ${missing} of ${dates.length} days`);
    for (let i = 1; i < c.length; i++) {
      c[i] ??= c[i - 1];
      // A missed split shows up as an impossible one-day move.
      const move = c[i] / c[i - 1];
      if (move > 1.7 || move < 0.55) throw new Error(`${s} moves ${move.toFixed(2)}x on ${dates[i]}; check its splits`);
    }
    symbols[s] = { c, d };
  }
  return { source, dates, symbols };
}

async function fromMarketstack(key) {
  const rows = [];
  for (const symbol of SYMBOLS) {
    for (let offset = 0, total = 1; offset < total; ) {
      const q = new URLSearchParams({ access_key: key, symbols: symbol, date_from: FROM, date_to: TO, sort: "ASC", limit: "1000", offset: String(offset) });
      const res = await fetch(`https://api.marketstack.com/v2/eod?${q}`);
      // Never print the address: it holds the key.
      if (!res.ok) throw new Error(`Marketstack answered ${res.status} for ${symbol}`);
      const { data, pagination } = await res.json();
      if (!data?.length) break;
      for (const r of data) rows.push({ symbol, date: r.date.slice(0, 10), close: r.close, split: r.split_factor ?? 1, dividend: r.dividend ?? 0 });
      total = pagination.total;
      offset += data.length;
      await new Promise((ok) => setTimeout(ok, 250));
    }
  }
  return shape(rows, "marketstack");
}

function testData() {
  let seed = 20261223;
  const rnd = () => ((seed = (seed * 1103515245 + 12345) % 2147483648) + 1) / 2147483650;
  const z = () => Math.sqrt(-2 * Math.log(rnd())) * Math.cos(2 * Math.PI * rnd());
  const days = [];
  for (let t = Date.parse(FROM); t <= Date.parse(TO); t += 864e5) if (![0, 6].includes(new Date(t).getUTCDay())) days.push(new Date(t).toISOString().slice(0, 10));
  // Flat, round starting prices, so nobody takes these for the real ones.
  const start = { F: 10, NFLX: 40, BND: 80 };
  const vol = { TSLA: 0.55, NVDA: 0.45, NFLX: 0.4, ARKK: 0.35, F: 0.35, VTI: 0.01, BND: 0.05, AOA: 0.02 };
  const beta = { BND: 0.05, AOA: 0.8, TSLA: 1.7, NVDA: 1.6, ARKK: 1.5, XLK: 1.2, ED: 0.4, WMT: 0.5 };
  const level = Object.fromEntries(SYMBOLS.map((s) => [s, start[s] ?? 100]));
  const rows = [];
  days.forEach((date, i) => {
    const market = 0.0003 + 0.0105 * z();
    for (const symbol of SYMBOLS) {
      const v = (vol[symbol] ?? 0.2) / Math.sqrt(252);
      level[symbol] *= Math.exp((beta[symbol] ?? 1) * market + v * z() - (v * v) / 2);
      rows.push({ symbol, date, close: level[symbol], split: 1, dividend: i % 63 === 40 && !["TSLA", "NFLX", "ARKK"].includes(symbol) ? level[symbol] * 0.005 : 0 });
    }
  });
  return shape(rows, "test");
}

async function main() {
  const key = process.env.MARKETSTACK_ACCESS_KEY;
  rmSync(OUT, { force: true });
  if (!key && process.env.VERCEL_ENV === "production") {
    console.log("Paper Trading Lab: no price key, so real companies stay off.");
    return;
  }
  try {
    const data = key ? await fromMarketstack(key) : testData();
    mkdirSync(dirname(OUT), { recursive: true });
    writeFileSync(OUT, JSON.stringify(data));
    console.log(`Paper Trading Lab: wrote ${data.source} prices for ${SYMBOLS.length} symbols, ${data.dates.length} days.`);
  } catch (e) {
    // The rest of the site should still deploy.
    console.warn(`Paper Trading Lab: real companies are off for this build. ${e.message}`);
  }
}

if (process.argv[1] === fileURLToPath(import.meta.url)) await main();
