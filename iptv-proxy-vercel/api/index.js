// VERCEL SERVERLESS FUNCTION PROXY (CommonJS)
const http = require('http');

const TARGET_IP = '154.6.241.50';
const TARGET_HOST = 'bteg2025.me';
const TARGET_PORT = 80;

module.exports = async (req, res) => {
    // 1. Handle CORS
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', '*');

    if (req.method === 'OPTIONS') {
        return res.status(200).end();
    }

    // 2. Build Target Path
    const url = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
    const finalPath = url.pathname + url.search;

    // 3. Prepare Headers
    const headers = {};
    const skipHeaders = ['host', 'connection', 'content-length', 'x-vercel-id', 'x-vercel-proxy-signature'];

    for (const key in req.headers) {
        if (!skipHeaders.includes(key.toLowerCase())) {
            headers[key] = req.headers[key];
        }
    }

    headers['Host'] = TARGET_HOST;
    headers['User-Agent'] = 'IPTV Smarters Pro';

    // 4. Execute Proxy Request
    return new Promise((resolve) => {
        const options = {
            hostname: TARGET_IP,
            port: TARGET_PORT,
            path: finalPath,
            method: req.method,
            headers: headers,
            timeout: 10000
        };

        const proxyReq = http.request(options, (proxyRes) => {
            res.status(proxyRes.statusCode);

            // Forward relevant headers
            const forwardHeaders = ['content-type', 'content-disposition', 'content-length'];
            forwardHeaders.forEach(h => {
                if (proxyRes.headers[h]) {
                    res.setHeader(h, proxyRes.headers[h]);
                }
            });

            proxyRes.pipe(res);
            proxyRes.on('end', () => resolve());
        });

        proxyReq.on('error', (e) => {
            res.status(502).json({ error: 'Proxy Error', message: e.message });
            resolve();
        });

        if (req.body) {
            proxyReq.write(typeof req.body === 'string' ? req.body : JSON.stringify(req.body));
        }
        proxyReq.end();
    });
};
