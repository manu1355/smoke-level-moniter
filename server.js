const http = require("node:http");

let latestValue = null;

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

  if (url.pathname !== "/") {
    res.writeHead(404);
    res.end("Not found");
    return;
  }

  res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
  res.end(`<!doctype html>
<html>
  <head><meta charset="utf-8"><title>Smoke Level Monitor</title></head>
  <body>
    <h1>Smoke Level Monitor</h1>
    <p>Latest sensor value: ${latestValue === null ? "Waiting for a reading" : latestValue}</p>
  </body>
</html>`);
});

server.listen(3001, "127.0.0.1", () => {
  console.log("Open http://localhost:3001");
});