const http = require("node:http");

const PORT = 3003;
const version = "v1";
const orders = [];

http.createServer(async (req, res) => {
  res.setHeader("Content-Type", "application/json");

  if (req.url === "/health") {
    return res.end(JSON.stringify({
      status: "healthy",
      service: "order-service"
    }));
  }

  if (req.url === "/orders" && req.method === "GET") {
    return res.end(JSON.stringify({
      service: "order-service",
      version,
      data: orders
    }));
  }

  if (req.url === "/orders" && req.method === "POST") {
    try {
      let body = "";

      for await (const chunk of req) {
        body += chunk;
      }

      const order = {
        ...JSON.parse(body),
        id: orders.length + 1
      };

      orders.push(order);

      res.statusCode = 201;
      return res.end(JSON.stringify(order));

    } catch {
      res.statusCode = 400;
      return res.end(JSON.stringify({
        error: "Invalid order"
      }));
    }
  }

  res.statusCode = 404;
  res.end(JSON.stringify({ error: "Not found" }));

}).listen(PORT, "0.0.0.0", () => {
  console.log(`Order Service running on port ${PORT}`);
});