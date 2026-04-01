const http = require("http");
const fs   = require("fs");
const path = require("path");

const PORT = process.env.PORT || 3000;

const mimeTypes = {
  ".html":  "text/html; charset=utf-8",
  ".css":   "text/css",
  ".js":    "application/javascript",
  ".json":  "application/json",
  ".png":   "image/png",
  ".jpg":   "image/jpeg",
  ".jpeg":  "image/jpeg",
  ".gif":   "image/gif",
  ".svg":   "image/svg+xml",
  ".ico":   "image/x-icon",
  ".ttf":   "font/ttf",
  ".woff":  "font/woff",
  ".woff2": "font/woff2",
  ".mp3":   "audio/mpeg",
  ".wav":   "audio/wav",
  ".webp":  "image/webp",
};

const server = http.createServer((req, res) => {
  // فك تشفير الـ URL (مهم للأحرف العربية)
  let urlPath;
  try {
    urlPath = decodeURIComponent(req.url.split("?")[0]);
  } catch {
    urlPath = req.url.split("?")[0];
  }

  const filePath = path.join(
    __dirname,
    urlPath === "/" ? "index.html" : urlPath
  );

  const ext         = path.extname(filePath).toLowerCase();
  const contentType = mimeTypes[ext] || "application/octet-stream";
  const isHTML      = ext === ".html" || urlPath === "/";

  fs.readFile(filePath, (err, content) => {
    if (err) {
      if (err.code === "ENOENT") {
        // أرجع الـ index.html لأي مسار مش موجود
        fs.readFile(path.join(__dirname, "index.html"), (_err2, fallback) => {
          const headers = {
            "Content-Type": "text/html; charset=utf-8",
            "Cache-Control": "no-cache, no-store, must-revalidate",
            "Pragma":        "no-cache",
            "Expires":       "0",
          };
          res.writeHead(200, headers);
          res.end(fallback || "", "utf-8");
        });
      } else {
        res.writeHead(500);
        res.end("Server Error");
      }
    } else {
      const headers = { "Content-Type": contentType };
      // منع التخزين المؤقت للـ HTML فقط
      if (isHTML) {
        headers["Cache-Control"] = "no-cache, no-store, must-revalidate";
        headers["Pragma"]        = "no-cache";
        headers["Expires"]       = "0";
      } else {
        headers["Cache-Control"] = "public, max-age=3600";
      }
      res.writeHead(200, headers);
      res.end(content, "utf-8");
    }
  });
});

server.on("error", (err) => {
  if (err.code === "EADDRINUSE") {
    console.error(`Port ${PORT} in use, retrying in 2s...`);
    setTimeout(() => server.listen(PORT, "0.0.0.0"), 2000);
  } else {
    console.error("Server error:", err);
    process.exit(1);
  }
});

process.on("SIGTERM", () => {
  server.close(() => {
    console.log("Server closed.");
    process.exit(0);
  });
});

process.on("SIGINT", () => {
  server.close(() => process.exit(0));
});

server.listen(PORT, "0.0.0.0", () => {
  console.log(`✅ Server running at http://0.0.0.0:${PORT}`);
});
