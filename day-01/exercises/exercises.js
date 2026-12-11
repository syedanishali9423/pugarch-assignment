// Day 1 - 15+ programming problems with simple tests. Run: node exercises.js
const reverseString = (s) => s.split("").reverse().join("");
const isPalindrome = (s) => { const c = s.toLowerCase().replace(/[^a-z0-9]/g, ""); return c === reverseString(c); };
const largest = (a) => Math.max(...a);
const secondLargest = (a) => { const u = [...new Set(a)].sort((x, y) => y - x); return u[1]; };
const removeDuplicates = (a) => [...new Set(a)];
const missingNumber = (a, n) => (n * (n + 1)) / 2 - a.reduce((s, x) => s + x, 0); // 1..n
const duplicateNumber = (a) => { const seen = new Set(); for (const x of a) { if (seen.has(x)) return x; seen.add(x); } return null; };
const charFrequency = (s) => { const m = {}; for (const c of s) m[c] = (m[c] || 0) + 1; return m; };
const firstNonRepeating = (s) => { const f = charFrequency(s); for (const c of s) if (f[c] === 1) return c; return null; };
const mergeSorted = (a, b) => { const r = []; let i = 0, j = 0; while (i < a.length && j < b.length) r.push(a[i] <= b[j] ? a[i++] : b[j++]); return r.concat(a.slice(i), b.slice(j)); };
const commonElements = (a, b) => { const s = new Set(b); return [...new Set(a.filter((x) => s.has(x)))]; };
class Stack { constructor() { this.items = []; } push(x) { this.items.push(x); } pop() { return this.items.pop(); } peek() { return this.items[this.items.length - 1]; } isEmpty() { return this.items.length === 0; } }
class Queue { constructor() { this.items = []; } enqueue(x) { this.items.push(x); } dequeue() { return this.items.shift(); } isEmpty() { return this.items.length === 0; } }
const maxSubarraySum = (a) => { let best = a[0], cur = a[0]; for (let i = 1; i < a.length; i++) { cur = Math.max(a[i], cur + a[i]); best = Math.max(best, cur); } return best; }; // Kadane O(n)
const bubbleSort = (arr) => { const a = [...arr]; for (let i = 0; i < a.length; i++) for (let j = 0; j < a.length - i - 1; j++) if (a[j] > a[j + 1]) [a[j], a[j + 1]] = [a[j + 1], a[j]]; return a; };
const factorial = (n) => (n <= 1 ? 1 : n * factorial(n - 1));
const fibonacci = (n) => (n < 2 ? n : fibonacci(n - 1) + fibonacci(n - 2));
const binarySearch = (a, t) => { let l = 0, h = a.length - 1; while (l <= h) { const m = (l + h) >> 1; if (a[m] === t) return m; a[m] < t ? (l = m + 1) : (h = m - 1); } return -1; };
const validParentheses = (s) => { const st = new Stack(), p = { ")": "(", "]": "[", "}": "{" }; for (const c of s) { if ("([{".includes(c)) st.push(c); else if (st.pop() !== p[c]) return false; } return st.isEmpty(); };

const assert = require("assert");
assert.strictEqual(reverseString("hello"), "olleh");
assert.strictEqual(isPalindrome("A man, a plan, a canal: Panama"), true);
assert.strictEqual(largest([3, 9, 2]), 9);
assert.strictEqual(secondLargest([3, 9, 2, 9]), 3);
assert.deepStrictEqual(removeDuplicates([1, 1, 2, 3, 3]), [1, 2, 3]);
assert.strictEqual(missingNumber([1, 2, 4, 5], 5), 3);
assert.strictEqual(duplicateNumber([1, 2, 3, 2]), 2);
assert.deepStrictEqual(charFrequency("aab"), { a: 2, b: 1 });
assert.strictEqual(firstNonRepeating("swiss"), "w");
assert.deepStrictEqual(mergeSorted([1, 3, 5], [2, 4]), [1, 2, 3, 4, 5]);
assert.deepStrictEqual(commonElements([1, 2, 3], [2, 3, 4]), [2, 3]);
const st = new Stack(); st.push(1); st.push(2); assert.strictEqual(st.pop(), 2);
const q = new Queue(); q.enqueue(1); q.enqueue(2); assert.strictEqual(q.dequeue(), 1);
assert.strictEqual(maxSubarraySum([-2, 1, -3, 4, -1, 2, 1, -5, 4]), 6);
assert.deepStrictEqual(bubbleSort([5, 2, 9, 1]), [1, 2, 5, 9]);
assert.strictEqual(factorial(5), 120);
assert.strictEqual(fibonacci(10), 55);
assert.strictEqual(binarySearch([1, 3, 5, 7], 5), 2);
assert.strictEqual(validParentheses("{[()]}"), true);
console.log("All 19 exercises passed");
