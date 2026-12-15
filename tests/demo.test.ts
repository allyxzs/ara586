import { test } from "node:test";
import assert from "node:assert/strict";
import { rodarDemo } from "../src/demo.ts";
import { graficoSVG } from "../src/grafico.ts";

test("demo determinística com valores conferidos", () => {
  const a = rodarDemo();
  assert.equal(a, rodarDemo());
  for (const trecho of [
    "Ocupação geral: 69,1% (38/55)",
    "LOTADA",
    "Distância total das trilhas: 25,5 km",
    "Checklist de impacto mínimo: 6/8 (75,0%)",
    "Não substitui a sinalização",
  ]) {
    assert.ok(a.includes(trecho), `demo sem ${trecho}`);
  }
});

test("gráfico determinístico", () => {
  const g = graficoSVG();
  assert.equal(g, graficoSVG());
  assert.ok(g.includes("Trilha do Mirante") && g.includes("100,0% lotada") && g.includes("11,0 km"));
});
