import * as fs from 'node:fs';

const name = fs.readdirSync('/input').find((n) => n.endsWith('.in'))!;
const data = fs.readFileSync('/input/' + name, 'utf8');
let lines = data.split('\n').map((s) => (s.endsWith('\r') ? s.slice(0, -1) : s));
if (lines.length && lines[lines.length - 1] === '') lines.pop();
if (!lines.length) lines = [''];

function longest(s: string): number {
  const n = s.length;
  if (n < 2) return n;
  let best = 1;
  const d1 = new Int32Array(n);
  let l = 0, r = -1;
  for (let i = 0; i < n; i++) {
    let k = i > r ? 1 : Math.min(d1[l + r - i], r - i + 1);
    while (i - k >= 0 && i + k < n && s.charCodeAt(i - k) === s.charCodeAt(i + k)) k++;
    d1[i] = k--;
    if (i + k > r) { l = i - k; r = i + k; }
    if (2 * d1[i] - 1 > best) best = 2 * d1[i] - 1;
  }
  const d2 = new Int32Array(n);
  l = 0; r = -1;
  for (let i = 0; i < n; i++) {
    let k = i > r ? 0 : Math.min(d2[l + r - i + 1], r - i + 1);
    while (i - k - 1 >= 0 && i + k < n && s.charCodeAt(i - k - 1) === s.charCodeAt(i + k)) k++;
    d2[i] = k--;
    if (i + k > r) { l = i - k - 1; r = i + k; }
    if (2 * d2[i] > best) best = 2 * d2[i];
  }
  return best;
}

fs.mkdirSync('/output', { recursive: true });
fs.writeFileSync('/output/' + name.replace(/\.in$/, '.out'), lines.map(longest).join('\n') + '\n');
