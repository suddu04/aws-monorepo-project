const http = require("node:http");

const PORT = 3001;
const version = "v2";

http.createServer((req, res) => {
  res.setHeader("Content-Type", "application/json");

  if (req.url === "/health") {
    return res.end(JSON.stringify({
      status: "healthy",
      service: "user-service"
    }));
  }

  if (req.url === "/users") {
    return res.end(JSON.stringify({
      service: "user-service",
      version,
      data: [
        { id: 1, name: "Sudhanshu" },
        { id: 2, name: "Rahul" }
      ]
    }));
  }

  res.statusCode = 404;
  res.end(JSON.stringify({ error: "Not found" }));

}).listen(PORT, "0.0.0.0", () => {
  console.log(`User Service running on port ${PORT}`);
});