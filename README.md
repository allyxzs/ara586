# ARA 586 — Ecoturismo

![Demonstração do ARA 586](assets/demo.gif)

<img src="assets/logo.svg" width="96" alt="Logo do ARA 586: poste com setas de trilha e bússola">

**A placa de trilha do parque, só que local: trilhas com distância e dificuldade informadas, grupos e guias, vagas e o checklist de impacto mínimo — sem nuvem e sem fingir que é o mapa oficial.**

> ⚠️ **Ressalva importante:** o ARA 586 é **organização do grupo**. Ele **não substitui a sinalização nem as regras do parque**, não garante a condição da trilha e não dispensa guia credenciado onde ele é exigido. Distância, dificuldade e vagas são as que você registrou.

Família ARA 5xx (Agentes de Domínio). Local e privado: roda em `127.0.0.1:5860`, em TypeScript com type stripping do Node 22+, zero dependências, sem CDN e sem mandar dado algum para fora da máquina. Não há mapa ao vivo, previsão do tempo nem reserva online — os dados são os do seu arquivo JSON.

## O que faz

- **Trilhas** — cada uma com distância (km) e dificuldade informadas (`leve`, `moderada`, `difícil`), vagas e inscritos: ocupação, vagas restantes, lotadas e tempo estimado de caminhada por ritmo de referência (leve 4 km/h · moderada 3 km/h · difícil 2,2 km/h — estimativa, não promessa de chegada).
- **Grupos e guias** — carga de cada guia (quantas trilhas conduz e quantas pessoas leva), para não sobrecarregar ninguém.
- **Vagas** — ocupação geral do parque e por trilha, com a lotada destacada.
- **Checklist de impacto mínimo** — itens feitos × pendentes (lixo de volta, água reutilizável, não alimentar animais, avisar a portaria…), com percentual de prontidão do grupo.
- **Interface web** em forma de placa de trilha de parque: poste de madeira com setas direcionais entalhadas para cada trilha, bússola de latão com agulha que gira e quadro de avisos do checklist — marcar item recalcula pela API local.
- **Gráfico SVG** gerado pelo próprio código (comando `grafico`), determinístico byte a byte.

## Exemplo conferido (demo)

`./bin/ara586 demo` usa dados fictícios fixos (referência 2026-12-15) e imprime, entre outras linhas:

```text
  Trilha da Cachoeira      3,2 km · leve · guia Marina · 12/15 inscritos (80,0%) · restam 3 vagas · tempo estimado 0,80 h
  Trilha do Mirante        6,5 km · moderada · guia Rafael · 12/12 inscritos (100,0%) · LOTADA · tempo estimado 2,17 h
Ocupação geral: 69,1% (38/55) · 1 trilha lotada
Distância total das trilhas: 25,5 km · média 6,38 km por trilha
Checklist de impacto mínimo: 6/8 (75,0%)
  pendente: Kit de primeiros socorros do guia
```

![Placa de trilha do ARA 586](assets/print.png)

![Gráfico gerado pelo próprio ARA 586](assets/grafico.svg)

## Como rodar

Requer Node 22.18+ (type stripping nativo, sem build e sem dependências).

```bash
./bin/ara586 demo                       # demonstração determinística offline
./bin/ara586 analisar exemplo/trilhas.json
./bin/ara586 tempo 11 difícil           # tempo estimado: 5,00 h
./bin/ara586 grafico > assets/grafico.svg
./bin/ara586 serve                      # http://127.0.0.1:5860
./bin/ara586 --version
```

O formato do arquivo está em [`exemplo/trilhas.json`](exemplo/trilhas.json): `parque`, `trilhas[]` (`nome`, `distanciaKm`, `dificuldade`, `vagas`, `inscritos`, `guia`) e `checklist[]` (`item`, `feito`). Inscritos acima das vagas ou dificuldade desconhecida são erros claros, não números inventados.

## Interface web e API JSON

`./bin/ara586 serve` sobe só em localhost (`127.0.0.1:5860`):

| Rota | O que devolve |
|---|---|
| `GET /` | placa de trilha com setas, bússola e quadro do checklist |
| `GET /api/health` | `{"ok":true,"agente":"ara586","porta":5860}` |
| `GET /api/demo` | parque da demo + resumo JSON |
| `POST /api/analisar` | parque JSON → resumo (ocupação, guias, checklist) |
| `POST /api/tempo` | `{"distanciaKm":6.5,"dificuldade":"moderada"}` → tempo estimado |

## Testes

```bash
make test    # node --test tests/*.test.ts
make check   # testes + gráfico com diff byte a byte + demo
make assets  # regenera print.png e demo.gif (Python + PIL)
```

Os testes cobrem o resumo da demo conferido (vagas, ocupação, lotada, distâncias, guias, checklist), tempo estimado por dificuldade, erros de registro, demo e gráfico determinísticos, CLI e o servidor (`/api/health`, `/api/demo`, `/api/analisar`, `/api/tempo`, página). O CI (`.github/workflows/ci.yml`, ubuntu-24.04) roda testes, demo, gráfico com diff e os comandos `analisar`/`tempo`.

## Privacidade

Tudo local: lista de inscritos e roteiro do grupo não saem da máquina; não há conta, telemetria nem rede externa. O servidor escuta apenas em `127.0.0.1`. Deixe só pegadas — também nos dados.

## Licença

MIT — veja [LICENSE](LICENSE). Copyright (c) 2026 allyxzs.
