import { expedientePorDiaDaSemana, horariosDeEntrada, horariosOcupados } from '../dados/conteudo';
import { formatarHora } from './formato';
import type { Expediente, ServicoAgendavel } from './tipos';

const DIAS = ['Domingo', 'Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado'];
const DIAS_CURTOS = ['Dom.', 'Seg.', 'Ter.', 'Qua.', 'Qui.', 'Sex.', 'Sáb.'];
const MESES = [
  'janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho',
  'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro',
];

/** Feriados nacionais de data fixa, em MM-DD. */
const FERIADOS_FIXOS = [
  '01-01', '04-21', '05-01', '09-07', '10-12', '11-02', '11-15', '11-20', '12-25',
];

const DIAS_OFERECIDOS = 12;
/** Limite da busca: nunca há tantos dias seguidos sem vaga. */
const DIAS_PROCURADOS = 60;

const dois = (n: number) => String(n).padStart(2, '0');

export const paraIso = (data: Date) =>
  `${data.getFullYear()}-${dois(data.getMonth() + 1)}-${dois(data.getDate())}`;

/** Interpreta AAAA-MM-DD no fuso local; null quando o dia não existe. */
export function deIso(iso: string): Date | null {
  const partes = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
  if (!partes) return null;
  const data = new Date(Number(partes[1]), Number(partes[2]) - 1, Number(partes[3]));
  return paraIso(data) === iso ? data : null;
}

/** Domingo de Páscoa pelo algoritmo gregoriano anônimo. */
function pascoa(ano: number): Date {
  const a = ano % 19;
  const b = Math.floor(ano / 100);
  const c = ano % 100;
  const d = Math.floor(b / 4);
  const e = b % 4;
  const g = Math.floor((8 * b + 13) / 25);
  const h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4);
  const k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const soma = h + l - 7 * m + 114;
  return new Date(ano, Math.floor(soma / 31) - 1, (soma % 31) + 1);
}

export function ehFeriado(data: Date): boolean {
  const sextaSanta = pascoa(data.getFullYear());
  sextaSanta.setDate(sextaSanta.getDate() - 2);
  const iso = paraIso(data);
  return FERIADOS_FIXOS.includes(iso.slice(5)) || iso === paraIso(sextaSanta);
}

/** O expediente do dia, ou null quando a loja está fechada. */
export const expedienteDe = (data: Date): Expediente | null =>
  ehFeriado(data) ? null : (expedientePorDiaDaSemana[data.getDay()] ?? null);

export interface Horario {
  minutos: number;
  disponivel: boolean;
}

/**
 * Os horários de um dia. O que começa ou termina fora do expediente nem aparece;
 * o que já passou ou está ocupado aparece sem poder ser escolhido.
 */
export function horariosDe(iso: string, servico: ServicoAgendavel, agora: Date): Horario[] {
  const data = deIso(iso);
  const expediente = data && expedienteDe(data);
  if (!data || !expediente) return [];
  const hoje = paraIso(agora);
  const minutosAgora = agora.getHours() * 60 + agora.getMinutes();
  const ocupados = horariosOcupados[data.getDay()] ?? [];
  return horariosDeEntrada
    .filter(
      (inicio) =>
        inicio >= expediente.abre &&
        inicio + servico.duracaoMin <= expediente.fecha &&
        inicio <= (servico.entradaAte ?? expediente.fecha),
    )
    .map((minutos) => ({
      minutos,
      disponivel:
        !ocupados.includes(minutos) && (iso > hoje || (iso === hoje && minutos > minutosAgora)),
    }));
}

/** Os próximos dias com ao menos um horário livre para o serviço, a partir de hoje. */
export function diasDisponiveis(servico: ServicoAgendavel, agora: Date): string[] {
  const dias: string[] = [];
  for (let i = 0; i < DIAS_PROCURADOS && dias.length < DIAS_OFERECIDOS; i++) {
    const iso = paraIso(new Date(agora.getFullYear(), agora.getMonth(), agora.getDate() + i));
    if (horariosDe(iso, servico, agora).some((h) => h.disponivel)) dias.push(iso);
  }
  return dias;
}

/** "Terça, 29 de dezembro" */
export function formatarDia(iso: string): string {
  const data = deIso(iso);
  return data ? `${DIAS[data.getDay()]}, ${data.getDate()} de ${MESES[data.getMonth()]}` : '';
}

/** "Ter., 29/12, às 9h" */
export function formatarQuando(iso: string, horario: number | null): string {
  const data = deIso(iso);
  if (!data) return 'Escolha o dia';
  const dia = `${DIAS_CURTOS[data.getDay()]}, ${dois(data.getDate())}/${dois(data.getMonth() + 1)}`;
  return horario === null ? `${dia}, escolha o horário` : `${dia}, às ${formatarHora(horario)}`;
}
