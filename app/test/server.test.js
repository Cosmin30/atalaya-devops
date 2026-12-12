const test = require('node:test');
const assert = require('node:assert');
const { createApp } = require('../server');

async function withServer(fn) {
  const srv = createApp();
  await new Promise((resolve) => srv.listen(0, resolve)); 
  try {
    await fn(`http://127.0.0.1:${srv.address().port}`);
  } finally {
    srv.close();
    srv.closeAllConnections(); // închide conexiunile keep-alive rămase de la fetch
  }
}

test('healthz răspunde ok', async () => {
  await withServer(async (base) => {
    const r = await fetch(`${base}/healthz`);
    assert.equal(r.status, 200);
    assert.deepEqual(await r.json(), { status: 'ok' });
  });
});

test('matches întoarce o listă de meciuri', async () => {
  await withServer(async (base) => {
    const r = await fetch(`${base}/api/matches`);
    assert.equal(r.status, 200);
    const data = await r.json();
    assert.ok(Array.isArray(data) && data.length > 0);
    assert.ok(data[0].id && data[0].kickoff);
  });
});