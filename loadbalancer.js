const express = require('express');
const { createProxyMiddleware } = require('http-proxy-middleware');

const app = express();

const servers = [
    "http://localhost:3001",
    "http://localhost:3002"
]

let currentServerIndex = 0;

app.use((req,res,next) => {
    const target = servers[currentServerIndex];

    console.log(`Proxying request to: ${target}`);

    currentServerIndex = (currentServerIndex + 1) % servers.length;

    createProxyMiddleware({
        target,
        changeOrigin: true
    })(req,res,next);

})

app.listen(8080, () => {
    console.log("Load balancer is running on port 8080")
})