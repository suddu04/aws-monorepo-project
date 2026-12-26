const http = require("node:http");

const PORT = 3002;
const version = "v1";

http.createServer((req, res) => {
  res.setHeader("Content-Type", "application/json");

  if (req.url === "/health") {
    return res.end(JSON.stringify({
      status: "healthy",
      service: "product-service"
    }));
  }

  if (req.url === "/products") {
    return res.end(JSON.stringify({
      service: "product-service",
      version,
      data: [
        { id: 1, name: "Laptop", price: 45000 },
        { id: 2, name: "Mobile", price: 20000 }
      ]
    }));
  }

  res.statusCode = 404;
  res.end(JSON.stringify({ error: "Not found" }));

}).listen(PORT, "0.0.0.0", () => {
  console.log(`Product Service running on port ${PORT}`);
});