// しゃこの きっぷ（乗り物を押して動かせる回数）。出動 1 回で 2 まい、10 まいまで。docs/design-rewards.md 4.6
const test = require('node:test');
const assert = require('node:assert/strict');
const R = require('../src/rewards.js');
const S = require('../src/storage.js');

test('出動を終えると 2 まい増え、10 まいで止まる', () => {
  assert.equal(R.earnTickets(0), 2);
  assert.equal(R.earnTickets(2), 4);
  assert.equal(R.earnTickets(9), 10);
  assert.equal(R.earnTickets(10), 10);
  let n = 0;
  for (let i = 0; i < 8; i++) n = R.earnTickets(n);
  assert.equal(n, 10);
});

test('1 まい使うと 1 減る。0 まいでは使えない', () => {
  assert.deepEqual(R.spendTicket(3), { ok: true, left: 2 });
  assert.deepEqual(R.spendTicket(1), { ok: true, left: 0 });
  assert.deepEqual(R.spendTicket(0), { ok: false, left: 0 });
});

test('保存の補正: 無い値（この機能より前の子）は 2 まい。範囲外・不正な値は丸める', () => {
  assert.equal(S.normalizeProfile({}).garageTickets, 2);
  assert.equal(S.normalizeProfile(null).garageTickets, 2);
  assert.equal(S.normalizeProfile({ garageTickets: 0 }).garageTickets, 0);
  assert.equal(S.normalizeProfile({ garageTickets: 7 }).garageTickets, 7);
  assert.equal(S.normalizeProfile({ garageTickets: 25 }).garageTickets, 10);
  assert.equal(S.normalizeProfile({ garageTickets: 3.7 }).garageTickets, 3);
  assert.equal(S.normalizeProfile({ garageTickets: -1 }).garageTickets, 2);
  assert.equal(S.normalizeProfile({ garageTickets: '5' }).garageTickets, 2);
});
