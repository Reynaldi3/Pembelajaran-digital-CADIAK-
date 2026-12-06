const http = require('http');

const data = JSON.stringify({ email: 'admin@pijak-app.com', password: 'password123' }); // assuming standard password

const req = http.request({
  hostname: 'localhost',
  port: 5000,
  path: '/api/auth/login',
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Content-Length': data.length
  }
}, (res) => {
  let body = '';
  res.on('data', d => body += d);
  res.on('end', () => {
    try {
      const { token } = JSON.parse(body);
      if(!token) { console.log('No token:', body); return; }
      
      const req2 = http.request({
        hostname: 'localhost',
        port: 5000,
        path: '/api/kuis',
        method: 'GET',
        headers: { 'Authorization': `Bearer ${token}` }
      }, (res2) => {
        let body2 = '';
        res2.on('data', d => body2 += d);
        res2.on('end', () => console.log('GET /api/kuis:', res2.statusCode, body2));
      });
      req2.end();
    } catch(e) { console.log(e); }
  });
});
req.write(data);
req.end();
