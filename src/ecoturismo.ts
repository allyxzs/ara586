// ARA 586 — Ecoturismo. Núcleo local e determinístico: trilhas com
// distância/dificuldade informadas, grupos e guias, vagas e checklist de
// impacto mínimo. Não é mapa oficial, não promete segurança nem condição
// da trilha — distância, dificuldade e vagas são as que você registrou.

export type Dificuldade = "leve" | "moderada" | "difícil";

export interface Trilha {
  nome: string;
  distanciaKm: number;
  dificuldade: Dificuldade;
  vagas: number;
  inscritos: number;
  guia: string;
}

export interface ItemChecklist {
  item: string;
  feito: boolean;
}

export interface Parque {
  parque: string;
  trilhas: Trilha[];
  checklist: ItemChecklist[];
}

export interface TrilhaResumo extends Trilha {
  vagasRestantes: number;
  ocupacao: number; // percentual 0..100
  lotada: boolean;
  tempoEstimadoH: number;
}

export interface Resumo {
  parque: string;
  trilhas: TrilhaResumo[];
  vagasTotal: number;
  inscritosTotal: number;
  ocupacao: number;
  trilhasLotadas: number;
  distanciaTotalKm: number;
  distanciaMediaKm: number;
  porDificuldade: Record<Dificuldade, number>;
  guias: { guia: string; trilhas: number; pessoas: number }[];
  checklist: { total: number; feitos: number; percentual: number; pendentes: string[] };
  ressalva: string;
}

export const RESSALVA =
  "Organização do grupo apenas: distância, dificuldade e vagas são as informadas por você. Não substitui a sinalização nem as regras do parque, não garante condição da trilha e não dispensa guia credenciado onde ele é exigido.";

// Ritmo de referência por dificuldade informada (km/h), só para estimar
// o tempo de caminhada do grupo — não é promessa de chegada.
export const RITMO_KMH: Record<Dificuldade, number> = {
  leve: 4,
  moderada: 3,
  difícil: 2.2,
};

const r1 = (v: number): number => Math.round(v * 10) / 10;
const r2 = (v: number): number => Math.round(v * 100) / 100;

/** Tempo estimado de caminhada: distância ÷ ritmo da dificuldade. */
export function tempoEstimado(distanciaKm: number, dificuldade: Dificuldade): number {
  if (!(dificuldade in RITMO_KMH)) {
    throw new Error(`dificuldade desconhecida: ${dificuldade} (use leve/moderada/difícil)`);
  }
  if (distanciaKm <= 0) throw new Error("distância precisa ser positiva");
  return r2(distanciaKm / RITMO_KMH[dificuldade]);
}

export function analisar(p: Parque): Resumo {
  const porDificuldade: Record<Dificuldade, number> = { leve: 0, moderada: 0, difícil: 0 };
  const guiasMapa = new Map<string, { guia: string; trilhas: number; pessoas: number }>();
  let vagasTotal = 0;
  let inscritosTotal = 0;
  let distanciaTotal = 0;
  let lotadas = 0;
  const trilhas = p.trilhas.map((t) => {
    if (!(t.dificuldade in RITMO_KMH)) {
      throw new Error(`trilha "${t.nome}": dificuldade desconhecida ${t.dificuldade}`);
    }
    if (t.vagas < 0 || t.inscritos < 0) throw new Error(`trilha "${t.nome}" com número negativo`);
    if (t.inscritos > t.vagas) {
      throw new Error(`trilha "${t.nome}": inscritos (${t.inscritos}) acima das vagas (${t.vagas})`);
    }
    porDificuldade[t.dificuldade] += 1;
    const g = guiasMapa.get(t.guia) ?? { guia: t.guia, trilhas: 0, pessoas: 0 };
    g.trilhas += 1;
    g.pessoas += t.inscritos;
    guiasMapa.set(t.guia, g);
    vagasTotal += t.vagas;
    inscritosTotal += t.inscritos;
    distanciaTotal += t.distanciaKm;
    const lotada = t.vagas > 0 && t.inscritos === t.vagas;
    if (lotada) lotadas += 1;
    return {
      ...t,
      vagasRestantes: t.vagas - t.inscritos,
      ocupacao: t.vagas > 0 ? r1((t.inscritos / t.vagas) * 100) : 0,
      lotada,
      tempoEstimadoH: tempoEstimado(t.distanciaKm, t.dificuldade),
    };
  });
  const feitos = p.checklist.filter((i) => i.feito).length;
  return {
    parque: p.parque,
    trilhas,
    vagasTotal,
    inscritosTotal,
    ocupacao: vagasTotal > 0 ? r1((inscritosTotal / vagasTotal) * 100) : 0,
    trilhasLotadas: lotadas,
    distanciaTotalKm: r1(distanciaTotal),
    distanciaMediaKm: p.trilhas.length > 0 ? r2(distanciaTotal / p.trilhas.length) : 0,
    porDificuldade,
    guias: [...guiasMapa.values()].sort((a, b) => b.pessoas - a.pessoas || a.guia.localeCompare(b.guia)),
    checklist: {
      total: p.checklist.length,
      feitos,
      percentual: p.checklist.length > 0 ? r1((feitos / p.checklist.length) * 100) : 0,
      pendentes: p.checklist.filter((i) => !i.feito).map((i) => i.item),
    },
    ressalva: RESSALVA,
  };
}

export const km = (v: number): string => `${v.toFixed(1).replace(".", ",")} km`;
export const horas = (v: number): string => `${v.toFixed(2).replace(".", ",")} h`;
