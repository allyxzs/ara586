import { test } from "node:test";
import assert from "node:assert/strict";
import { analisar, tempoEstimado } from "../src/ecoturismo.ts";
import { parqueDemo } from "../src/demo.ts";

test("resumo da demo: vagas, ocupação e lotada", () => {
  const r = analisar(parqueDemo());
  assert.equal(r.vagasTotal, 55);
  assert.equal(r.inscritosTotal, 38);
  assert.equal(r.ocupacao, 69.1);
  assert.equal(r.trilhasLotadas, 1);
  assert.equal(r.trilhas[1].lotada, true);
  assert.equal(r.trilhas[0].vagasRestantes, 3);
  assert.equal(r.trilhas[0].ocupacao, 80);
});

test("distâncias, dificuldades e guias", () => {
  const r = analisar(parqueDemo());
  assert.equal(r.distanciaTotalKm, 25.5);
  assert.equal(r.distanciaMediaKm, 6.38);
  assert.deepEqual(r.porDificuldade, { leve: 2, moderada: 1, difícil: 1 });
  assert.deepEqual(r.guias[0], { guia: "Marina", trilhas: 2, pessoas: 17 });
  assert.equal(r.guias.length, 3);
});

test("checklist de impacto mínimo", () => {
  const r = analisar(parqueDemo());
  assert.equal(r.checklist.total, 8);
  assert.equal(r.checklist.feitos, 6);
  assert.equal(r.checklist.percentual, 75);
  assert.equal(r.checklist.pendentes.length, 2);
  assert.match(r.ressalva, /Não substitui a sinalização/);
});

test("tempo estimado por dificuldade", () => {
  assert.equal(tempoEstimado(3.2, "leve"), 0.8);
  assert.equal(tempoEstimado(6.5, "moderada"), 2.17);
  assert.equal(tempoEstimado(11, "difícil"), 5);
  assert.throws(() => tempoEstimado(0, "leve"));
  assert.throws(() => tempoEstimado(5, "extrema" as never));
});

test("inscritos acima das vagas é erro", () => {
  const p = parqueDemo();
  p.trilhas[0].inscritos = 99;
  assert.throws(() => analisar(p), /acima das vagas/);
});
