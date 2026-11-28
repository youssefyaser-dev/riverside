import test from 'node:test';
import assert from 'node:assert/strict';
import { evaluate5, compare, best, name, combos, equity, deck, parse } from '../src/poker.js';

const ev = (s) => evaluate5(s.split(' '));
test('deck has 52 unique cards', () => assert.equal(new Set(deck()).size, 52));
test('bad card throws', () => assert.throws(() => parse('Xx'), /Bad card/));
test('categories', () => {
  assert.equal(name(ev('As Kd 9c 5h 2s')), 'High card'); assert.equal(name(ev('As Ad 9c 5h 2s')), 'Pair'); assert.equal(name(ev('As Ad 9c 9h 2s')), 'Two pair');
  assert.equal(name(ev('As Ad Ac 5h 2s')), 'Three of a kind'); assert.equal(name(ev('5s 6d 7c 8h 9s')), 'Straight'); assert.equal(name(ev('As 3s 9s 5s 2s')), 'Flush');
  assert.equal(name(ev('As Ad Ac 5h 5s')), 'Full house'); assert.equal(name(ev('As Ad Ac Ah 2s')), 'Four of a kind'); assert.equal(name(ev('5s 6s 7s 8s 9s')), 'Straight flush');
});
test('wheel is the lowest straight', () => { assert.equal(name(ev('As 2d 3c 4h 5s')), 'Straight'); assert.ok(compare(ev('As 2d 3c 4h 5s'), ev('2s 3d 4c 5h 6s')) < 0); });
test('royal beats lower straight flush', () => assert.ok(compare(ev('As Ks Qs Js Ts'), ev('9h 8h 7h 6h 5h')) > 0));
test('kickers decide pairs', () => { assert.ok(compare(ev('As Ad Kc 5h 2s'), ev('Ah Ac Qc 5d 2d')) > 0); assert.equal(compare(ev('As Ad Kc 5h 2s'), ev('Ah Ac Kd 5d 2d')), 0); });
test('full house compares trips first', () => assert.ok(compare(ev('Ks Kd Kc 2h 2s'), ev('Qs Qd Qc Ah As')) > 0));
test('combos count', () => { assert.equal(combos([1, 2, 3, 4, 5, 6, 7], 5).length, 21); assert.equal(combos([1, 2], 3).length, 0); });
test('best of seven finds the hidden flush', () => assert.equal(name(best('As 9s 4s 2s 7s Kd Kc'.split(' '))), 'Flush'));
test('best of seven prefers full house over trips', () => assert.equal(name(best('Ks Kd Kc 2h 2s 9d 4c'.split(' '))), 'Full house'));
test('aces beat a random hand most of the time', () => { const e = equity(['As', 'Ad'], [], 1, 1500); assert.ok(e.win > 0.78 && e.win < 0.9, e.win); });
test('equity is deterministic and sums to one', () => { const a = equity(['7s', '2d'], [], 1, 500, 3), b = equity(['7s', '2d'], [], 1, 500, 3); assert.deepEqual(a, b); assert.ok(Math.abs(a.win + a.tie + a.lose - 1) < 1e-9); });
test('made hand on the river is certain against nobody better', () => { const e = equity(['As', 'Ks'], ['Qs', 'Js', 'Ts', '2d', '3c'], 1, 300); assert.equal(e.win, 1); });
