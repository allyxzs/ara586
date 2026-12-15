import { analisar, horas, km, type Parque } from "./ecoturismo.ts";

// Dados fictícios e fixos da demo (offline, determinística).
export function parqueDemo(): Parque {
  return {
    parque: "Parque Estadual Serra Verde (exemplo)",
    trilhas: [
      { nome: "Trilha da Cachoeira", distanciaKm: 3.2, dificuldade: "leve", vagas: 15, inscritos: 12, guia: "Marina" },
      { nome: "Trilha do Mirante", distanciaKm: 6.5, dificuldade: "moderada", vagas: 12, inscritos: 12, guia: "Rafael" },
      { nome: "Trilha do Pico", distanciaKm: 11, dificuldade: "difícil", vagas: 8, inscritos: 5, guia: "Marina" },
      { nome: "Trilha do Rio Claro", distanciaKm: 4.8, dificuldade: "leve", vagas: 20, inscritos: 9, guia: "Joana" },
    ],
    checklist: [
      { item: "Levar todo o lixo de volta (inclusive orgânico)", feito: true },
      { item: "Garrafa de água reutilizável para cada pessoa", feito: true },
      { item: "Protetor solar e repelente aplicados antes da trilha", feito: true },
      { item: "Calçado fechado conferido do grupo", feito: true },
      { item: "Não alimentar nem tocar nos animais", feito: true },
      { item: "Permanecer na trilha demarcada", feito: true },
      { item: "Kit de primeiros socorros do guia", feito: false },
      { item: "Avisar a portaria do parque do roteiro e horário de volta", feito: false },
    ],
  };
}

export function rodarDemo(): string {
  const r = analisar(parqueDemo());
  const linhas: string[] = [
    "ARA 586 — Ecoturismo (demo local, dados fictícios)",
    `${r.parque} · referência 2026-12-15`,
    "Trilhas, grupos e vagas:",
    ...r.trilhas.map(
      (t) =>
        `  ${t.nome.padEnd(24)} ${km(t.distanciaKm)} · ${t.dificuldade} · guia ${t.guia} · ` +
        `${t.inscritos}/${t.vagas} inscritos (${t.ocupacao.toFixed(1).replace(".", ",")}%)` +
        `${t.lotada ? " · LOTADA" : ` · restam ${t.vagasRestantes} vagas`} · tempo estimado ${horas(t.tempoEstimadoH)}`,
    ),
    `Ocupação geral: ${r.ocupacao.toFixed(1).replace(".", ",")}% (${r.inscritosTotal}/${r.vagasTotal}) · ${r.trilhasLotadas} trilha lotada`,
    `Distância total das trilhas: ${km(r.distanciaTotalKm)} · média ${r.distanciaMediaKm.toFixed(2).replace(".", ",")} km por trilha`,
    `Por dificuldade: ${r.porDificuldade.leve} leve · ${r.porDificuldade.moderada} moderada · ${r.porDificuldade["difícil"]} difícil`,
    "Guias: " + r.guias.map((g) => `${g.guia} (${g.trilhas} trilhas, ${g.pessoas} pessoas)`).join(" · "),
    `Checklist de impacto mínimo: ${r.checklist.feitos}/${r.checklist.total} (${r.checklist.percentual.toFixed(1).replace(".", ",")}%)`,
    ...r.checklist.pendentes.map((item) => `  pendente: ${item}`),
    `Ressalva: ${r.ressalva}`,
  ];
  return linhas.join("\n") + "\n";
}
