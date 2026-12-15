import { test } from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";

const bin = new URL("../bin/ara586", import.meta.url).pathname;

test("CLI --version, demo, tempo e grafico", () => {
  assert.match(execFileSync(bin, ["--version"], { encoding: "utf-8" }), /ara586 1\.0\.0/);
  assert.match(execFileSync(bin, ["demo"], { encoding: "utf-8" }), /Ecoturismo/);
  assert.match(execFileSync(bin, ["tempo", "11", "difícil"], { encoding: "utf-8" }), /5,00 h/);
  assert.match(execFileSync(bin, ["grafico"], { encoding: "utf-8" }), /<svg/);
});
