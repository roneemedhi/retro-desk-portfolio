import assert from "node:assert";
// WCAG AA contrast for the semantic text pairs used in both themes.
function lum(hex) {
  const c = hex.replace('#','').match(/../g).map((v) => { v = parseInt(v,16)/255;
    return v <= 0.03928 ? v/12.92 : Math.pow((v+0.055)/1.055, 2.4); });
  return 0.2126*c[0] + 0.7152*c[1] + 0.0722*c[2];
}
function ratio(a,b) { const x=lum(a), y=lum(b); return (Math.max(x,y)+0.05)/(Math.min(x,y)+0.05); }
const pairs = [
  ["#26352e", "#f4f0e7"],
  ["#595b50", "#f4f0e7"],
  ["#4f5247", "#eae5d9"],
  ["#354f3e", "#f4f0e7"],
  ["#f4f0e7", "#354f3e"],
  ["#8f4f33", "#f4f0e7"],
  ["#f0ead9", "#17211a"],
  ["#c9d2c2", "#17211a"],
  ["#c9d2c2", "#243528"],
  ["#a9c6a4", "#17211a"],
  ["#17211a", "#a9c6a4"],
  ["#e0a37e", "#17211a"],
  ["#f0ead9", "#0f1711"]
];
for (const [fg,bg] of pairs) assert.ok(ratio(fg,bg) >= 4.5, `${fg} on ${bg} = ${ratio(fg,bg).toFixed(2)}`);
console.log("retro-desk-portfolio theme contrast tests passed");
