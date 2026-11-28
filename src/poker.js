export const RANKS = '23456789TJQKA', SUITS = 'shdc';
export const CATS = ['High card', 'Pair', 'Two pair', 'Three of a kind', 'Straight', 'Flush', 'Full house', 'Four of a kind', 'Straight flush'];
export const parse = (s) => { const r = RANKS.indexOf(s[0]), u = SUITS.indexOf(s[1]); if (r < 0 || u < 0 || s.length !== 2) throw new Error('Bad card: ' + s); return { r, s: u }; };
export const deck = () => RANKS.split('').flatMap((r) => SUITS.split('').map((s) => r + s));
export function rng(seed) { let x = seed >>> 0 || 1; return () => ((x = (Math.imul(x, 1664525) + 1013904223) >>> 0) / 4294967296); }
export function evaluate5(cards) {
  const cs = cards.map(parse), ranks = cs.map((c) => c.r).sort((a, b) => b - a), flush = cs.every((c) => c.s === cs[0].s);
  const uniq = [...new Set(ranks)]; let high = -1;
  if (uniq.length === 5) { if (ranks[0] - ranks[4] === 4) high = ranks[0]; else if (ranks.join() === '12,3,2,1,0') high = 3; }
  const cnt = {}; ranks.forEach((r) => (cnt[r] = (cnt[r] || 0) + 1));
  const groups = Object.entries(cnt).map(([r, n]) => [n, +r]).sort((a, b) => b[0] - a[0] || b[1] - a[1]), shape = groups.map((g) => g[0]).join(''), tb = groups.map((g) => g[1]);
  let cat;
  if (high >= 0 && flush) cat = 8; else if (shape === '41') cat = 7; else if (shape === '32') cat = 6; else if (flush) cat = 5; else if (high >= 0) cat = 4; else if (shape === '311') cat = 3; else if (shape === '221') cat = 2; else if (shape === '2111') cat = 1; else cat = 0;
  return { cat, tb: high >= 0 ? [high] : tb };
}
export const compare = (a, b) => (a.cat - b.cat) || (() => { for (let i = 0; i < Math.min(a.tb.length, b.tb.length); i++) if (a.tb[i] !== b.tb[i]) return a.tb[i] - b.tb[i]; return 0; })();
export function combos(arr, k) { if (k === 0) return [[]]; if (arr.length < k) return []; const [h, ...t] = arr; return [...combos(t, k - 1).map((c) => [h, ...c]), ...combos(t, k)]; }
export function best(cards) { let top = null; for (const c of combos(cards, 5)) { const e = evaluate5(c); if (!top || compare(e, top) > 0) top = { ...e, cards: c }; } return top; }
export const name = (e) => CATS[e.cat];
export function equity(hero, board, villains = 1, trials = 2000, seed = 7) {
  const used = new Set([...hero, ...board]), pool = deck().filter((c) => !used.has(c)), rand = rng(seed); let win = 0, tie = 0;
  for (let t = 0; t < trials; t++) {
    const d = [...pool]; for (let i = d.length - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); [d[i], d[j]] = [d[j], d[i]]; }
    const need = 5 - board.length, full = [...board, ...d.splice(0, need)], h = best([...hero, ...full]);
    let res = 1; for (let v = 0; v < villains; v++) { const vh = best([...d.splice(0, 2), ...full]), c = compare(h, vh); if (c < 0) { res = 0; break; } if (c === 0) res = Math.min(res, 0.5); }
    res === 1 ? win++ : res === 0.5 ? tie++ : 0;
  }
  return { win: win / trials, tie: tie / trials, lose: 1 - (win + tie) / trials };
}
