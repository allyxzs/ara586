// ARA 586 — Ecoturismo: placa de trilha local de trilhas, guias e vagas.
import { readFileSync } from "node:fs";
import { analisar, tempoEstimado, type Dificuldade, type Parque } from "./ecoturismo.ts";
import { rodarDemo } from "./demo.ts";
import { graficoSVG } from "./grafico.ts";
import { servir } from "./servidor.ts";

export const VERSAO = "1.0.0";

const USO = `ARA 586 — Ecoturismo (local e privado)
Uso:
  ara586 demo                                   demonstração determinística offline
  ara586 analisar arquivo.json                  resume o parque JSON (exemplo/trilhas.json)
  ara586 tempo <distânciaKm> <leve|moderada|difícil>
                                                tempo estimado de caminhada
  ara586 grafico                                gráfico SVG no stdout
  ara586 serve                                  placa de trilha em http://127.0.0.1:5860
  ara586 --version | --help
Ressalva: não substitui a sinalização nem as regras do parque.
`;

export function executar(args: string[]): void {
  const [comando, ...resto] = args;
  switch (comando) {
    case undefined:
    case "--help":
    case "-h":
    case "help":
      process.stdout.write(USO);
      break;
    case "--version":
    case "version":
      console.log("ara586", VERSAO);
      break;
    case "demo":
      process.stdout.write(rodarDemo());
      break;
    case "grafico":
      process.stdout.write(graficoSVG());
      break;
    case "analisar": {
      if (!resto[0]) throw new Error("uso: ara586 analisar arquivo.json");
      const parque = JSON.parse(readFileSync(resto[0], "utf-8")) as Parque;
      console.log(JSON.stringify(analisar(parque), null, 2));
      break;
    }
    case "tempo": {
      const distancia = Number(resto[0]);
      if (resto[0] === undefined || Number.isNaN(distancia)) {
        throw new Error("uso: ara586 tempo <distânciaKm> <leve|moderada|difícil>");
      }
      const dificuldade = (resto[1] ?? "leve") as Dificuldade;
      const tempo = tempoEstimado(distancia, dificuldade);
      console.log(
        `${distancia.toFixed(1).replace(".", ",")} km em trilha ${dificuldade}: tempo estimado ${tempo.toFixed(2).replace(".", ",")} h (ritmo de referência, não promessa de chegada).`,
      );
      break;
    }
    case "serve":
      servir();
      break;
    default:
      process.stdout.write(USO);
      process.exitCode = 2;
  }
}

if (import.meta.url === `file://${process.argv[1]}`) {
  try {
    executar(process.argv.slice(2));
  } catch (e) {
    console.error("erro:", e instanceof Error ? e.message : e);
    process.exit(1);
  }
}
