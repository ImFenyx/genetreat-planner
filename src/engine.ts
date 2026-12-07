export type TipoBloco =
  "Main" | "SubMain" | "Side" | "Side Opcional" | "Lazer" | "Rápidas";

export interface Bloco {
  id: number;
  titulo: string;
  microAcao: string;
  inicioMin: number;
  fimMin: number;
  tipo: TipoBloco;
  concluido: boolean;
}

const dailyCalendar: Bloco[] = [
  {
    id: 1,
    titulo: "Estudar TS",
    microAcao: "Escrever função de somar números",
    inicioMin: 840,
    fimMin: 930,
    tipo: "Main",
    concluido: false,
  },
  {
    id: 2,
    titulo: "Platinar Left 4 Dead 2: Fatia 1",
    microAcao: "Abrir o modo sobrevivência",
    inicioMin: 960,
    fimMin: 1020,
    tipo: "Lazer",
    concluido: false,
  },
  {
    id: 3,
    titulo: "Comer pizza",
    microAcao: "Comprar a pizza de calabresa",
    inicioMin: 1240,
    fimMin: 1300,
    tipo: "Lazer",
    concluido: false,
  },
];

function blocosSeCruzam(a: Bloco, b: Bloco): boolean {
  return a.inicioMin < b.fimMin && b.inicioMin < a.fimMin;
}

export function rotinaValidada(
  blocos: Bloco[],
  inicioSonoMin: number,
): boolean {
  for (const bloco of blocos) {
    if (bloco.fimMin <= bloco.inicioMin) return false;
    if (bloco.fimMin > inicioSonoMin) return false;
  }
  for (let i = 0; i < blocos.length; i++) {
    for (let j = i + 1; j < blocos.length; j++) {
      if (blocosSeCruzam(blocos[i], blocos[j])) return false;
    }
  }
  return true;
}
export function calcularMinutosOcupados(blocos: Bloco[]): number {
  let total = 0;
  for (const bloco of blocos) total += bloco.fimMin - bloco.inicioMin;
  return total;
}

export function calcularPercentualLivre(
  blocos: Bloco[],
  inicioDiaMin: number,
  inicioSonoMin: number,
): number {
  const minOcupados = calcularMinutosOcupados(blocos);

  const total = inicioSonoMin - inicioDiaMin;
  const livre = total - minOcupados;
  const porcentagemLivre = Math.round((livre / total) * 100);

  return porcentagemLivre;
}

export function sugerirProximoCorte(
  blocos: Bloco[],
  inicioDiaMin: number,
  inicioSonoMin: number,
  margemMinima: number = 20,
): Bloco | null {
  const livre = calcularPercentualLivre(blocos, inicioDiaMin, inicioSonoMin)
  if (livre >= margemMinima) return null;

  const ordemCorte: TipoBloco[] = [
    "Side Opcional",
    "Side",
    "SubMain",
    "Lazer",
    "Main",
  ];

  for (const tipoAlvo of ordemCorte) {
    for (const bloco of blocos) {
      if (bloco.tipo === tipoAlvo && !bloco.concluido) return bloco;
    }
  }
  return null;
}

/*
const result = sugerirProximoCorte(dailyCalendar, 540, 1260, 85);
console.log(
  "Precisa de Corte?:",
  result ? `Sim, apague ${result.titulo}` : "Não.",
);
console.log("Rotina válida:", rotinaValidada(dailyCalendar, 1260));
console.log(calcularPercentualLivre(dailyCalendar, 540, 1260));
console.log("Total ocupado:", calcularMinutosOcupados(dailyCalendar));
*/