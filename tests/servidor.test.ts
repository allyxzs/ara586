import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import type { Server } from "node:http";
import { criarServidor } from "../src/servidor.ts";

let servidor: Server;
let base: string;

before(async () => {
  servidor = criarServidor();
  await new Promise<void>((resolve) => servidor.listen(0, "127.0.0.1", resolve));
  const endereco = servidor.address();
  assert.ok(endereco && typeof endereco === "object");
  base = `http://127.0.0.1:${endereco.port}`;
});
after(() => servidor.close());

test("health e demo", async () => {
  const health = await (await fetch(`${base}/api/health`)).json();
  assert.deepEqual(health, { ok: true, agente: "ara586", porta: 5860 });
  const demo = await (await fetch(`${base}/api/demo`)).json();
  assert.equal(demo.resumo.ocupacao, 69.1);
  assert.equal(demo.parque.trilhas.length, 4);
});

test("página é a placa de trilha com bússola", async () => {
  const html = await (await fetch(`${base}/`)).text();
  assert.ok(html.includes("Bússola do guia") && html.includes("impacto mínimo") && html.includes("seta"));
});

test("POST /api/tempo e /api/analisar", async () => {
  const r = await fetch(`${base}/api/tempo`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ distanciaKm: 6.5, dificuldade: "moderada" }),
  });
  const tempo = await r.json();
  assert.equal(tempo.tempoEstimadoH, 2.17);

  const demo = await (await fetch(`${base}/api/demo`)).json();
  demo.parque.checklist[6].feito = true;
  const r2 = await fetch(`${base}/api/analisar`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(demo.parque),
  });
  const resumo = await r2.json();
  assert.equal(resumo.checklist.feitos, 7);
  assert.equal(resumo.checklist.percentual, 87.5);
});
