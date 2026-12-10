import { createServer } from "node:http";
import pc from "picocolors";
import { charger, enStock } from "./catalogue.js";

const port = Number(process.env.API_PORT ?? 3000);

const server = createServer((req, res) => {
  const json = (code, body) => {
    res.writeHead(code, { "content-type": "application/json" });
    res.end(JSON.stringify(body));
  };
  if (req.url === "/health")
    return json(200, { ok: true, app: process.env.APP_NAME });
  if (req.url === "/produits") return json(200, enStock(charger()));
  json(404, { erreur: "introuvable" });
});

server.listen(port, () => {
  console.log(
    pc.green(`${process.env.APP_NAME} écoute sur http://localhost:${port}`),
    pc.dim(`(LOG_LEVEL=${process.env.LOG_LEVEL})`),
  );
});
