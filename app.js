import { schedule, summary, money, duration } from './src/loan.js';
const $ = s => document.querySelector(s);
const ids = ['amt', 'rate', 'term', 'extra'];
function line(rows, principal, n, W, H) { const pts = [[0, principal], ...rows.map((r, i) => [i + 1, r.balance])]; return pts.map(([x, y], i) => `${i ? 'L' : 'M'}${(x / n * W).toFixed(1)},${(H - y / principal * H).toFixed(1)}`).join(' '); }
function render() {
  const P = +$('#amt').value, R = +$('#rate').value, T = +$('#term').value, E = +$('#extra').value;
  $('#oa').textContent = money(P, '$').replace('.00', ''); $('#or').textContent = R.toFixed(2) + '%'; $('#ot').textContent = duration(T); $('#oe').textContent = '+' + money(E).replace('.00', '');
  const s = summary(P, R, T, E);
  $('#pmt').textContent = money(s.payment + E); $('#note').textContent = E ? `${money(s.payment)} loan payment + ${money(E).replace('.00', '')} extra` : 'No extra payments';
  $('#ti').textContent = money(s.totalInterest).replace(/\.\d\d$/, ''); $('#po').textContent = duration(s.months); $('#si').textContent = E ? money(s.savedInterest).replace(/\.\d\d$/, '') : '$0';
  const base = schedule(P, R, T, 0), ex = schedule(P, R, T, E), W = 640, H = 200;
  const area = ex.length ? line(ex, P, T, W, H) + ` L${(ex.length / T * W).toFixed(1)},${H} L0,${H} Z` : '';
  $('#ch').innerHTML = `<defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--a)" stop-opacity=".35"/><stop offset="1" stop-color="var(--a)" stop-opacity="0"/></linearGradient></defs>` + [0.25, 0.5, 0.75].map(f => `<line x1="0" x2="${W}" y1="${H * f}" y2="${H * f}" class="gl"/>`).join('') + `<path d="${area}" fill="url(#g)"/><path d="${line(base, P, T, W, H)}" class="ln b"/><path d="${line(ex, P, T, W, H)}" class="ln a"/>`;
}
ids.forEach(i => $('#' + i).addEventListener('input', render));
$('#theme').onclick = () => { const r = document.documentElement; r.dataset.theme = r.dataset.theme === 'dark' ? 'light' : 'dark'; };
window.__set = (id, v) => { $('#' + id).value = v; render(); };
render(); window.__ready = true;
