export function payment(principal, annualRate, months) {
  if (months <= 0) throw new Error('months must be positive');
  const r = annualRate / 1200;
  return r === 0 ? principal / months : principal * r / (1 - Math.pow(1 + r, -months));
}
export function schedule(principal, annualRate, months, extra = 0) {
  const r = annualRate / 1200, pmt = payment(principal, annualRate, months), rows = [];
  let bal = principal, totalInt = 0;
  for (let n = 1; n <= months && bal > 0.005; n++) {
    const interest = bal * r; let prin = Math.min(bal, pmt - interest + extra);
    if (prin < 0) prin = 0;
    bal -= prin; totalInt += interest;
    rows.push({ n, payment: prin + interest, interest, principal: prin, balance: Math.max(0, bal), totalInterest: totalInt });
  }
  return rows;
}
export function summary(principal, annualRate, months, extra = 0) {
  const base = schedule(principal, annualRate, months, 0), s = schedule(principal, annualRate, months, extra);
  const last = s[s.length - 1], bl = base[base.length - 1];
  return { payment: payment(principal, annualRate, months), months: s.length, totalInterest: last.totalInterest, totalPaid: principal + last.totalInterest, savedInterest: bl.totalInterest - last.totalInterest, savedMonths: base.length - s.length };
}
export function yearly(rows) {
  const out = []; for (const r of rows) { const y = Math.ceil(r.n / 12); const o = out[y - 1] || (out[y - 1] = { year: y, interest: 0, principal: 0, balance: 0 }); o.interest += r.interest; o.principal += r.principal; o.balance = r.balance; } return out;
}
export const money = (x, cur = '$') => cur + x.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
export function duration(months) { const y = Math.floor(months / 12), m = months % 12; return [y ? `${y} yr` : '', m ? `${m} mo` : ''].filter(Boolean).join(' ') || '0 mo'; }
