import http from "node:http";
import { MongoClient } from "mongodb";

const PORT = Number(process.env.PORT) || 5000;
const MONGODB_URI =
  process.env.MONGODB_URI || "mongodb://localhost:27017";

const server = http.createServer((req, res) => {
  if (req.url === "/" && req.method === "GET") {
    res.writeHead(200, { "Content-Type": "application/json; charset=utf-8" });
    res.end(JSON.stringify({ ok: true, service: "todo-backend" }));
    return;
  }

  res.writeHead(404, { "Content-Type": "application/json; charset=utf-8" });
  res.end(JSON.stringify({ error: "Not Found" }));
});

async function main() {
  const client = new MongoClient(MONGODB_URI);
  await client.connect();
  await client.db().command({ ping: 1 });
  console.log("연결성공");

  server.listen(PORT, () => {
    console.log(`http://localhost:${PORT}`);
  });

  const shutdown = async () => {
    server.close();
    await client.close();
    process.exit(0);
  };

  process.once("SIGINT", shutdown);
  process.once("SIGTERM", shutdown);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
