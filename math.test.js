const assert = require('assert');
const { add, subtract } = require('./math');

assert.strictEqual(add(2, 3), 5);
assert.strictEqual(add(-1, 1), 0);

assert.strictEqual(subtract(5, 2), 3);
assert.strictEqual(subtract(2, 5), -3);

console.log('All tests passed!');
