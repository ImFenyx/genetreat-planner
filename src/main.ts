import "./styles/style.css";
import {
  type TipoBloco,
  type Bloco,
  calcularPercentualLivre,
  rotinaValidada,
} from "./engine";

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

const statusEl = pegarElemento<HTMLParagraphElement>("#status-rotina");
const listaEl = pegarElemento<HTMLUListElement>("#lista-blocos");
const formEl = pegarElemento<HTMLFormElement>("#form-bloco");
const tituloEl = pegarElemento<HTMLInputElement>("#titulo");
const microEl = pegarElemento<HTMLInputElement>("#micro-acao");
const inicioEl = pegarElemento<HTMLInputElement>("#inicio");
const fimEl = pegarElemento<HTMLInputElement>("#fim");
const tipoEl = pegarElemento<HTMLSelectElement>("#tipo");

const inicioDiaMin = 540; // 09:00
const inicioSonoMin = 1260; // 21:00

function horaParaMinutos(horaTexto: string): number {
  const partes = horaTexto.split(":");
  return Number(partes[0]) * 60 + Number(partes[1]);
}

function pegarElemento<T extends Element>(seletor: string): T {
  const el = document.querySelector<T>(seletor);
  if (!el) throw new Error(`Elemento ${seletor} não encontrado`);
  return el;
}

formEl.addEventListener("submit", (event) => {
  event.preventDefault();
  const newBloco: Bloco = {
    id: dailyCalendar.length + 1,
    titulo: tituloEl.value,
    microAcao: microEl.value,
    inicioMin: horaParaMinutos(inicioEl.value),
    fimMin: horaParaMinutos(fimEl.value),
    tipo: tipoEl.value as TipoBloco,
    concluido: false,
  };
  dailyCalendar.push(newBloco);
  formEl.reset();
  renderizar();
});

function renderizar() {
  const validado = rotinaValidada(dailyCalendar, inicioSonoMin);
  const percentual = calcularPercentualLivre(
    dailyCalendar,
    inicioDiaMin,
    inicioSonoMin,
  );
  statusEl.textContent = `Janela Livre: ${percentual}% | Rotina ${validado ? "Validada" : "Inválida"}`;
  listaEl.innerHTML = "";
  for (const bloco of dailyCalendar) {
    const li = document.createElement("li");
    li.textContent = `Nome: ${bloco.titulo}
      microAcao: ${bloco.microAcao}
      Tipo: ${bloco.tipo}`;
    listaEl.appendChild(li);
  }
}

renderizar();
