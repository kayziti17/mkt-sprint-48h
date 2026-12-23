/* serve.js — Tiny zero-dependency local HTTP server for persistent Microphone permission in Chrome/Edge */
const http = require("http");
const fs = require("fs");
const path = require("path");
const { exec } = require("child_process");

const ROOT = path.resolve(__dirname, "..");
const PORT = 4173;
const URL = `http://127.0.0.1:${PORT}/index.html`;

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".woff2": "font/woff2",
  ".md": "text/markdown; charset=utf-8"
};

const server = http.createServer((req, res) => {
  const cleanPath = decodeURIComponent((req.url || "/").split("?")[0]);
  const target = path.join(ROOT, cleanPath === "/" ? "index.html" : cleanPath);
  if (!target.startsWith(ROOT)) { res.writeHead(403); return res.end("Forbidden"); }
  fs.readFile(target, (err, data) => {
    if (err) { res.writeHead(404); return res.end("Not found"); }
    res.writeHead(200, { "Content-Type": MIME[path.extname(target).toLowerCase()] || "application/octet-stream" });
    res.end(data);
  });
});

server.on("error", err => {
  if (err.code === "EADDRINUSE") {
    console.log("Server da chay san! Dang mo trinh duyet: " + URL);
    exec(`start "" "${URL}"`);
  } else {
    console.error("Loi server:", err.message);
  }
});

server.listen(PORT, "127.0.0.1", () => {
  console.log("==================================================");
  console.log(" MKT Sprint 48h dang chay tai: " + URL);
  console.log(" Quyen Micro se duoc LUU VINH VIEN tren Chrome/Edge.");
  console.log(" Giu cua so nay mo khi hoc (dong cua so de tat).");
  console.log("==================================================");
  exec(`start "" "${URL}"`);
});
