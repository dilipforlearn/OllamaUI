const express = require('express');
const http = require('http');

const app = express();

// Parse JSON
app.use(express.json());

// Optional request log (comment out for lower overhead)
// app.use((req, res, next) => {
//   console.log(`📨 ${req.method} ${req.url}`);
//   next();
// });

// Custom proxy handler for /api/* routes
app.use('/api', (req, res) => {
  const path = `/api${req.url}`;  // Reconstruct full path with /api prefix
  const fullUrl = `http://localhost:11434${path}`;
  
  console.log(`🔄 Proxying to: ${fullUrl}`);
  
  const options = {
    hostname: 'localhost',
    port: 11434,
    path: path,
    method: req.method,
    headers: req.headers
  };

  const proxyReq = http.request(options, (proxyRes) => {
    console.log(`✅ Response from Ollama: ${proxyRes.statusCode}`);
    
    res.writeHead(proxyRes.statusCode, proxyRes.headers);
    proxyRes.pipe(res);
  });

  proxyReq.on('error', (err) => {
    console.error(`❌ Proxy error: ${err.message}`);
    res.status(500).json({ error: 'Proxy error', message: err.message });
  });

  // Send request body if present
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    proxyReq.write(JSON.stringify(req.body));
  }
  
  proxyReq.end();
});

// Serve static files
app.use(express.static('.'));

const PORT = 8000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});