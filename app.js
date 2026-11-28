import { RANKS, deck, best, name, equity } from './src/poker.js';
const $ = (id) => document.getElementById(id), SYM = { s: '♠', h: '♥', d: '♦', c: '♣' };
let hero = ['As', 'Kh'], board = ['Qs', 'Jd', '2c'];
const card = (c) => (c ? `<div class="card ${'hd'.includes(c[1]) ? 'r' : ''}">${c[0] === 'T' ? '10' : c[0]}<small>${SYM[c[1]]}</small></div>` : '<div class="card empty"></div>');
function draw() {
  $('hero').innerHTML = [0, 1].map((i) => card(hero[i])).join(''); $('board').innerHTML = [0, 1, 2, 3, 4].map((i) => card(board[i])).join('');
  const all = [...hero, ...board]; $('made').textContent = all.length >= 5 ? name(best(all)) : hero.length === 2 ? 'Pre-flop' : 'Pick two cards';
  if (hero.length === 2) { const e = equity(hero, board, +$('opp').value, 1500); $('bars').innerHTML = [['Win', e.win], ['Tie', e.tie], ['Lose', e.lose]].map(([k, v]) => `<div class="bar"><span>${k}</span><i><em style="width:${v * 100}%"></em></i><b>${(v * 100).toFixed(1)}%</b></div>`).join(''); } else $('bars').innerHTML = '';
  const used = new Set(all);
  $('pick').innerHTML = deck().sort((a, b) => 'shdc'.indexOf(a[1]) - 'shdc'.indexOf(b[1]) || RANKS.indexOf(a[0]) - RANKS.indexOf(b[0])).map((c) => `<button data-c="${c}" class="${'hd'.includes(c[1]) ? 'r' : ''} ${used.has(c) ? 'used' : ''}">${c[0]}${SYM[c[1]]}</button>`).join('');
}
$('pick').onclick = (e) => {
  const b = e.target.closest('button'); if (!b) return; const c = b.dataset.c;
  if (hero.includes(c)) hero = hero.filter((x) => x !== c); else if (board.includes(c)) board = board.filter((x) => x !== c);
  else if (hero.length < 2) hero.push(c); else if (board.length < 5) board.push(c);
  draw();
};
$('clear').onclick = () => { hero = []; board = []; draw(); };
$('opp').onchange = draw;
$('theme').onclick = () => { const d = document.documentElement; d.dataset.theme = d.dataset.theme === 'dark' ? '' : 'dark'; };
draw(); window.__ready = true;
