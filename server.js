const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");

let latestValue = null;
const page = fs.readFileSync(path.join(__dirname, "index.html"), "utf8");

const server = http.createServer((req, res) => {
  const url = new URL(req.url || "/", "http://localhost");

  if (url.pathname === "/sensor") {
    const value = url.searchParams.get("value");

    if (value === null || value.trim() === "" || !Number.isFinite(Number(value))) {
      res.writeHead(400, { "Content-Type": "text/plain; charset=utf-8" });
      res.end("Please provide a number, like /sensor?value=42");
      return;
    }

    latestValue = Number(value);
    res.writeHead(303, { Location: "/" });
    res.end();
    return;
  }

  if (url.pathname === "/api/reading") {
    res.writeHead(200, { "Content-Type": "application/json; charset=utf-8" });
    res.end(JSON.stringify({ value: latestValue }));
    return;
  }

  if (url.pathname === "/") {
    res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
    res.end(page);
    return;
  }

  res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
  res.end("Not found");
});

const port = Number(process.env.PORT) || 3001;

server.listen(port, "0.0.0.0", () => {
  console.log(`Server running on port ${port}`);
});
