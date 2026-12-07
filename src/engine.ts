type TipoBloco = "Main" | "Side" | "Side Opcional" | "Lazer" | "Rápidas";

interface Bloco {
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
];

/*
  TODO:
  1. Criar function blocosSeCruzam(a: Bloco, b: Bloco): boolean
     -> a.inicioMin < b.fimMin && b.inicioMin < a.fimMin
  2. Dentro de validaRotina, fazer dois `for` (i = 0; j = i + 1)
     -> se blocosSeCruzam(blocos[i], blocos[j]), passa = false e break
  3. Testar com um 3o bloco invadindo o horario do bloco 1 e rodar o bun

  RADAR (depois):
  - Validar bloco.fimMin <= bloco.inicioMin
  - Funcao sugerirProximoCorte(blocos) se livre < 20%
*/
function validaRotina(blocos: Bloco[], inicioSonoMin: number): boolean {
  let passa = true;
  
  for (const bloco of blocos) {
    if (bloco.fimMin > inicioSonoMin) {
      passa = false;
      break
    }
  }
  return passa;
}
function calcularMinutosOcupados(blocos: Bloco[]): number {
  let total = 0;

  for (const bloco of blocos) {
    total += bloco.fimMin - bloco.inicioMin;
  }
  return total;
}

function calcularPercentualLivre(
  blocos: Bloco[],
  inicioDiaMin: number,
  inicioSonoMin: number,
): number {
  let minOcupados = calcularMinutosOcupados(blocos);
  
  const total = inicioSonoMin - inicioDiaMin;
  const livre = total - minOcupados;
  const porcentagemLivre = Math.round((livre / total) * 100);
  
  return porcentagemLivre;
}
console.log(calcularPercentualLivre(dailyCalendar, 540, 1260));
console.log(dailyCalendar[0].titulo);
console.log(dailyCalendar[0].fimMin - dailyCalendar[0].inicioMin);

console.log("Total ocupado:", calcularMinutosOcupados(dailyCalendar));
