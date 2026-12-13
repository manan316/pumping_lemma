const test = require('node:test'), assert = require('node:assert');
const fs = require('node:fs'), path = require('node:path'), vm = require('node:vm');

// Load the pure logic script straight out of app.html
const html = fs.readFileSync(path.join(__dirname, '..', 'app.html'), 'utf8');
const L = {};
vm.runInNewContext(html.match(/<script id="logic">([\s\S]*?)<\/script>/)[1], L);

// every string over the alphabet up to the given length
const words = (alpha, max) => {
  let all = [''], last = [''];
  for (let n = 0; n < max; n++) { last = last.flatMap(w => [...alpha].map(c => w + c)); all = all.concat(last); }
  return all;
};
const accepts = (id, s) => L.simulate(id, s).accepted;

test('anbn machine accepts exactly a^n b^n', () => {
  for (const s of words('ab', 8)) assert.strictEqual(accepts('anbn', s), /^(a+)(b+)$/.test(s) && s.length === 2 * s.indexOf('b'), s);
});

test('the best attempt at anbncn wrongly accepts extra c', () => {
  assert.ok(accepts('anbncn', 'aabbcc'));
  assert.ok(accepts('anbncn', 'aabbccc'));
  assert.ok(!accepts('anbncn', 'aabcc'));
});

test('guessing machine accepts exactly even palindromes', () => {
  for (const s of words('ab', 8)) {
    const even = s.length > 0 && s.length % 2 === 0 && s === [...s].reverse().join('');
    assert.strictEqual(accepts('wwr', s), even, s);
  }
});

test('each guess of the middle is reported', () => {
  assert.deepStrictEqual([...L.guesses('abba')].map(g => g.ok), [false, true, false, false]);
});

test('the path is a legal run with a stack at every step', () => {
  const path = L.simulate('anbn', 'aabb').path;
  assert.strictEqual(path[0].stack, 'Z');
  assert.strictEqual(path[path.length - 1].state, 'qf');
  assert.strictEqual(Math.max(...path.map(c => c.stack.length)), 3);
});

test('window map: all red for non-context-free, some green for anbn', () => {
  const green = id => L.windowMap(id, L.testString(id, 4), 4).flat().filter(c => c.survivor).length;
  assert.strictEqual(green('anbncn'), 0);
  assert.strictEqual(green('ww'), 0);
  assert.ok(green('anbn') > 0);
});

test('pumping matches the lemma', () => {
  assert.strictEqual(L.pump(L.split('aabbcc', 1, 1, 1, 1), 2), 'aaabbbcc');
  assert.ok(!L.isAllowed('abc', 2, 0, 0, 1, 0));
});

test('explain gives the reason a string fails', () => {
  assert.match(L.explain('anbncn', 'aaabbbcc'), /3 a, 3 b, 2 c/);
  assert.match(L.explain('anbn', 'abab'), /out of order/);
  assert.match(L.explain('ww', 'abaa'), /ab, second half aa: they differ/);
  assert.match(L.explain('ww', 'aba'), /odd number/);
  assert.match(L.explain('anbn', ''), /empty/);
});
