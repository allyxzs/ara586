import { analisar } from "./ecoturismo.ts";
import { parqueDemo } from "./demo.ts";

// Gráfico determinístico gerado pelo próprio código: ocupação das
// trilhas e distância de cada uma, como tábuas da placa do parque.
export function graficoSVG(): string {
  const r = analisar(parqueDemo());
  const maiorDistancia = Math.max(...r.trilhas.map((t) => t.distanciaKm));
  const partes: string[] = [
    '<svg xmlns="http://www.w3.org/2000/svg" width="820" height="460" viewBox="0 0 820 460" role="img" aria-label="Trilhas da demo do ARA 586">',
    '<rect width="820" height="460" fill="#e9efdd"/>',
    '<text x="40" y="48" font-family="Georgia,serif" font-size="26" fill="#27401e">ARA 586 — Ecoturismo</text>',
    '<text x="40" y="74" font-family="Georgia,serif" font-size="14" fill="#55703f">Ocupação das trilhas · dados fictícios da demo</text>',
  ];
  let y = 96;
  for (const t of r.trilhas) {
    const cor = t.lotada ? "#b3402e" : "#3e6b2f";
    const largura = Math.round((t.ocupacao / 100) * 380);
    partes.push(`<text x="40" y="${y + 14}" font-family="Georgia,serif" font-size="15" fill="#27401e">${t.nome}</text>`);
    partes.push(`<rect x="300" y="${y}" width="380" height="16" rx="4" fill="#d5dfba"/>`);
    partes.push(`<rect x="300" y="${y}" width="${largura}" height="16" rx="4" fill="${cor}"/>`);
    partes.push(
      `<text x="692" y="${y + 14}" font-family="Georgia,serif" font-size="13" fill="${cor}">${t.ocupacao.toFixed(1).replace(".", ",")}%${t.lotada ? " lotada" : ""}</text>`,
    );
    y += 34;
  }
  y += 14;
  partes.push(`<text x="40" y="${y}" font-family="Georgia,serif" font-size="17" fill="#27401e">Distância informada de cada trilha</text>`);
  y += 16;
  for (const t of r.trilhas) {
    const largura = Math.round((t.distanciaKm / maiorDistancia) * 380);
    partes.push(`<text x="40" y="${y + 14}" font-family="Georgia,serif" font-size="15" fill="#27401e">${t.nome} (${t.dificuldade})</text>`);
    partes.push(`<rect x="300" y="${y}" width="380" height="16" rx="8" fill="#d5dfba"/>`);
    partes.push(`<rect x="300" y="${y}" width="${largura}" height="16" rx="8" fill="#8a5a2b"/>`);
    partes.push(
      `<text x="692" y="${y + 14}" font-family="Georgia,serif" font-size="13" fill="#27401e">${t.distanciaKm.toFixed(1).replace(".", ",")} km</text>`,
    );
    y += 34;
  }
  partes.push(
    `<text x="40" y="440" font-family="Georgia,serif" font-size="12" fill="#6b7d5c">Checklist de impacto mínimo: ${r.checklist.feitos}/${r.checklist.total}. Gráfico gerado pelo próprio ARA 586 (comando grafico).</text>`,
  );
  partes.push("</svg>");
  return partes.join("\n") + "\n";
}
