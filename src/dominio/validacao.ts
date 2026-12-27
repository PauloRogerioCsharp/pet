import { textosDoAgendamento } from '../dados/conteudo';
import { expedienteDe, deIso, horariosDe, paraIso } from './calendario';
import { servicoPorId } from './calculo';
import { soDigitos } from './formato';
import type { DadosDoAgendamento } from './tipos';

/** Na ordem da tela: o foco vai ao primeiro campo com erro. */
export const CAMPOS_VALIDADOS = ['pet', 'tutor', 'servico', 'telefone', 'dia', 'horario'] as const;
export type CampoValidado = (typeof CAMPOS_VALIDADOS)[number];
export type Erros = Partial<Record<CampoValidado, string>>;

export function validar(dados: DadosDoAgendamento, agora: Date): Erros {
  const mensagens = textosDoAgendamento.erros;
  const erros: Erros = {};
  if (!dados.pet.trim()) erros.pet = mensagens.pet;
  if (dados.tutor.trim().length < 2) erros.tutor = mensagens.tutor;
  if (![10, 11].includes(soDigitos(dados.telefone).length)) erros.telefone = mensagens.telefone;

  const servico = servicoPorId(dados.servico);
  if (!servico) erros.servico = mensagens.servico;

  const data = deIso(dados.dia);
  if (!data || dados.dia < paraIso(agora)) erros.dia = mensagens.dia;
  else if (!expedienteDe(data)) erros.dia = mensagens.diaFechado;
  else if (servico) {
    const livre = horariosDe(dados.dia, servico, agora).some(
      (h) => h.disponivel && h.minutos === dados.horario,
    );
    if (!livre) erros.horario = mensagens.horario;
  }
  return erros;
}
