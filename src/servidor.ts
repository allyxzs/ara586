import { createServer, type Server } from "node:http";
import { analisar, tempoEstimado, type Dificuldade, type Parque } from "./ecoturismo.ts";
import { parqueDemo } from "./demo.ts";
import { PAGINA_HTML } from "./pagina.ts";

export const PORTA = 5860;

function json(res: import("node:http").ServerResponse, status: number, valor: unknown): void {
  res.writeHead(status, { "Content-Type": "application/json; charset=utf-8" });
  res.end(JSON.stringify(valor));
}

async function lerCorpo(req: import("node:http").IncomingMessage): Promise<unknown> {
  const partes: Buffer[] = [];
  for await (const parte of req) partes.push(parte as Buffer);
  return JSON.parse(Buffer.concat(partes).toString("utf-8"));
}

export function criarServidor(): Server {
  return createServer(async (req, res) => {
    try {
      const url = new URL(req.url ?? "/", "http://127.0.0.1");
      if (req.method === "GET" && url.pathname === "/") {
        res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
        res.end(PAGINA_HTML);
      } else if (req.method === "GET" && url.pathname === "/api/health") {
        json(res, 200, { ok: true, agente: "ara586", porta: PORTA });
      } else if (req.method === "GET" && url.pathname === "/api/demo") {
        const parque = parqueDemo();
        json(res, 200, { parque, resumo: analisar(parque) });
      } else if (req.method === "POST" && url.pathname === "/api/analisar") {
        const parque = (await lerCorpo(req)) as Parque;
        json(res, 200, analisar(parque));
      } else if (req.method === "POST" && url.pathname === "/api/tempo") {
        const c = (await lerCorpo(req)) as { distanciaKm: number; dificuldade: Dificuldade };
        json(res, 200, {
          distanciaKm: c.distanciaKm,
          dificuldade: c.dificuldade,
          tempoEstimadoH: tempoEstimado(c.distanciaKm, c.dificuldade),
        });
      } else {
        json(res, 404, { erro: "rota não encontrada" });
      }
    } catch (e) {
      json(res, 400, { erro: e instanceof Error ? e.message : "erro inesperado" });
    }
  });
}

export function servir(): void {
  criarServidor().listen(PORTA, "127.0.0.1", () => {
    console.log(`ARA 586 em http://127.0.0.1:${PORTA} (só localhost; Ctrl+C para parar)`);
  });
}
