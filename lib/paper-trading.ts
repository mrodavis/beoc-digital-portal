/**
 * The Paper Trading Lab: a self-contained page at public/paper-trading/lab.html.
 *
 * It has no accounts and no server. Progress is kept in the student's browser.
 * On its <html> tag, data-site="beoc" sets the look and opens the advanced
 * lessons (shorting and options) only after the five basics, and data-home is
 * where the "Back to" link goes.
 *
 * data-prices names the file of real past prices, which
 * scripts/paper-trading-prices.mjs writes before each build. Without that file
 * the lab offers invented companies only.
 */
export const PAPER_TRADING_LAB_URL = "/paper-trading/lab.html";
