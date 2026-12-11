// Day 5 JS concepts demo. Run: node concepts.js
const emp = [{ n: "A", s: 50 }, { n: "B", s: 70 }, { n: "C", s: 90 }];
const { n, ...rest } = emp[0];                       // destructuring + rest
const merged = { ...rest, dept: "IT" };              // spread
console.log(`Name ${n}`, merged);                    // template literal
console.log(emp.map((e) => e.s), emp.filter((e) => e.s > 60), emp.reduce((a, e) => a + e.s, 0),
  emp.find((e) => e.n === "B"), emp.some((e) => e.s > 80), emp.every((e) => e.s > 40), [...emp].sort((a, b) => b.s - a.s));
const counter = () => { let c = 0; return () => ++c; };   // closure
const inc = counter(); inc(); console.log("closure:", inc());
console.log(hoisted()); function hoisted() { return "function hoisting works"; }
const wait = (ms, v) => new Promise((res) => setTimeout(() => res(v), ms));
(async () => {
  try { console.log(await Promise.all([wait(50, "p1"), wait(10, "p2")])); throw new Error("demo error"); }
  catch (e) { console.log("caught:", e.message); }
})();
console.log("event loop: this prints before async results");
