const assert = require('node:assert/strict');
const test = require('node:test');
const { total } = require('../src/total.js');

test('a coupon of 10 reduces a 100 total to 90', () => {
  assert.equal(total([{ price: 100 }], { amount: 10 }), 90);
});
