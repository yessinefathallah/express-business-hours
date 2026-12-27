const test = require('node:test');
const assert = require('node:assert/strict');
const { once } = require('node:events');
const { isOpen } = require('./middleware/hours');
const createApp = require('./server');

test('weekdays include 09:00 and exclude 17:00 in server time', () => {
  // 5 January 2026 was a Monday.
  assert.equal(isOpen(new Date(2026, 0, 5, 8, 59)), false);
  assert.equal(isOpen(new Date(2026, 0, 5, 9, 0)), true);
  assert.equal(isOpen(new Date(2026, 0, 9, 16, 59)), true);
  assert.equal(isOpen(new Date(2026, 0, 9, 17, 0)), false);
  assert.equal(isOpen(new Date(2026, 0, 10, 12)), false);
  assert.equal(isOpen(new Date(2026, 0, 11, 12)), false);
});

test('pages follow the schedule while the stylesheet stays available', async t => {
  let now = new Date(2026, 0, 5, 9);
  const server = createApp(() => now).listen(0, '127.0.0.1');
  await once(server, 'listening');
  t.after(() => server.close());
  const base = 'http://127.0.0.1:' + server.address().port;
  const pages = { '/': 'Home', '/services': 'Services', '/contact': 'Contact' };
  for (const [path, title] of Object.entries(pages)) {
    const response = await fetch(base + path);
    assert.equal(response.status, 200);
    const html = await response.text();
    assert.ok(html.includes('<h1>' + title + '</h1>'));
    for (const link of Object.keys(pages)) assert.ok(html.includes('href="' + link + '"'));
  }
  now = new Date(2026, 0, 5, 17);
  for (const path of Object.keys(pages)) {
    const response = await fetch(base + path);
    assert.equal(response.status, 503);
    assert.match(await response.text(), /Currently closed/);
  }
  const css = await fetch(base + '/Public/style.css');
  assert.equal(css.status, 200);
  assert.match(css.headers.get('content-type'), /text\/css/);
  assert.equal((await fetch(base + '/missing')).status, 404);
});
