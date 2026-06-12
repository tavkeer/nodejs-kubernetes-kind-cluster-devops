const express = require("express");
const client = require("prom-client");
const os = require("os");

const app = express();

const PORT = process.env.PORT || 3000;
const APP_VERSION = process.env.APP_VERSION || "1.0.0";

// Collect default Node.js metrics (CPU, memory, event loop, etc.)
client.collectDefaultMetrics();

// Custom metric: total HTTP requests
const httpRequestCounter = new client.Counter({
  name: "http_requests_total",
  help: "Total number of HTTP requests received",
});

// Middleware to count every request
app.use((req, res, next) => {
  httpRequestCounter.inc();
  next();
});

// Home page
app.get("/", (req, res) => {
  res.send(`
  <!DOCTYPE html>
  <html>
  <head>
    <title>DevOps Demo</title>
    <style>
      body {
        margin: 0;
        font-family: Arial, sans-serif;
        background: #0f172a;
        color: white;
        display: flex;
        justify-content: center;
        align-items: center;
        height: 100vh;
      }

      .card {
        text-align: center;
        padding: 40px;
        border-radius: 16px;
        background: #1e293b;
        box-shadow: 0 0 20px rgba(0,0,0,0.4);
        max-width: 600px;
      }

      h1 {
        color: #38bdf8;
      }

      p {
        font-size: 18px;
      }

      code {
        color: #22c55e;
      }
    </style>
  </head>
  <body>
    <div class="card">
      <h1>🚀 GitHub Actions CI/CD Demo</h1>
      <p>Deployment Successful!</p>
      <p>Node.js application is running.</p>
      <p><strong>Version:</strong> ${APP_VERSION}</p>
      <p><strong>Hostname:</strong> ${os.hostname()}</p>
      <p>Health: <code>/api/health</code></p>
      <p>Metrics: <code>/metrics</code></p>
    </div>
  </body>
  </html>
  `);
});

// Health endpoint
app.get("/api/health", (req, res) => {
  res.json({
    status: "UP",
    version: APP_VERSION,
    hostname: os.hostname(),
    uptime_seconds: process.uptime(),
    timestamp: new Date().toISOString(),
  });
});

// Liveness probe
app.get("/live", (req, res) => {
  res.status(200).send("OK");
});

// Readiness probe
app.get("/ready", (req, res) => {
  res.status(200).send("READY");
});

// Prometheus metrics endpoint
app.get("/metrics", async (req, res) => {
  res.set("Content-Type", client.register.contentType);
  res.end(await client.register.metrics());
});

// Start server
const server = app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

// Graceful shutdown
process.on("SIGTERM", () => {
  console.log("SIGTERM received. Shutting down gracefully...");
  server.close(() => {
    process.exit(0);
  });
});

process.on("SIGINT", () => {
  console.log("SIGINT received. Shutting down gracefully...");
  server.close(() => {
    process.exit(0);
  });
});
