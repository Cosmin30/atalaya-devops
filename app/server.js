const http = require('node:http');

const MATCHES = [
  { id: 'm01', home: 'CD Atalaya', away: 'Rival FC', kickoff: '2027-01-17T19:00:00+01:00' },
  { id: 'm02', home: 'CD Atalaya', away: 'Costa United', kickoff: '2027-02-07T16:15:00+01:00' },
];

function send(res, code, body) {
  res.writeHead(code, { 'content-type': 'application/json' });
  res.end(JSON.stringify(body));
}

function createApp() {
  return http.createServer((req, res) => {
    if (req.method === 'GET' && req.url === '/healthz') {
      return send(res, 200, { status: 'ok' });
    }
    if (req.method === 'GET' && req.url === '/api/matches') {
      return send(res, 200, MATCHES);
    }
    send(res, 404, { error: 'not found' });
  });
}

module.exports = { createApp };

if (require.main === module) {
  const port = process.env.PORT || 8080;
  createApp().listen(port, () => console.log(`pornit pe :${port}`));
}