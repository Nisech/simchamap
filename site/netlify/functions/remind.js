/* makes one calendar event with a reminder: s = start in UTC (20261227T180000Z), m = minutes before, n = name, l = address, i = notes */
const clean = (t, n) => String(t || '').replace(/[\u0000-\u001f\u007f]+/g, ' ').trim().slice(0, n);
const esc = t => t.replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,');
const fold = l => { const o = []; let c = '', b = 0; for (const ch of l) { const k = Buffer.byteLength(ch); if (b + k > 73) { o.push(c); c = ' '; b = 1; } c += ch; b += k; } return [...o, c].join('\r\n'); };
exports.handler = async e => {
  const q = e.queryStringParameters || {}, m = /^(\d{4})(\d\d)(\d\d)T(\d\d)(\d\d)00Z$/.exec(q.s || ''), mins = Number(q.m);
  if (!m || !Number.isInteger(mins) || mins < 0 || mins > 2880) return { statusCode: 400, body: 'Please go back and try again.' };
  const st = new Date(Date.UTC(m[1], m[2] - 1, m[3], m[4], m[5])), z = d => d.toISOString().replace(/[-:]|\.\d+/g, '');
  const n = clean(q.n, 160) || 'Simcha', l = clean(q.l, 160), i = clean(q.i, 300);
  let h = 0; for (const c of n + q.s) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  const L = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Stamford Hill Simchas//EN', 'METHOD:PUBLISH', 'BEGIN:VEVENT', `UID:${q.s}-${h}@simchamap`, 'DTSTAMP:' + z(new Date()), 'DTSTART:' + z(st), 'DTEND:' + z(new Date(+st + 36e5)), 'SUMMARY:' + esc(n), l && 'LOCATION:' + esc(l), i && 'DESCRIPTION:' + esc(i), 'BEGIN:VALARM', 'ACTION:DISPLAY', `TRIGGER:-PT${mins}M`, 'DESCRIPTION:' + esc(n), 'END:VALARM', 'END:VEVENT', 'END:VCALENDAR'].filter(Boolean);
  return { statusCode: 200, headers: { 'Content-Type': 'text/calendar; charset=utf-8', 'Content-Disposition': 'inline; filename="simcha.ics"', 'Cache-Control': 'no-store' }, body: L.map(fold).join('\r\n') + '\r\n' };
};
