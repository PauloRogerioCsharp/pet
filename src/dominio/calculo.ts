import { precoDoLevaETraz, produtos, servicosAgendaveis } from '../dados/conteudo';
import type { Centavos, Especie, Porte, ServicoAgendavel } from './tipos';

export interface ItemDoResumo {
  rotulo: string;
  valor: Centavos;
}

export interface Resumo {
  itens: ItemDoResumo[];
  total: Centavos;
  aPartirDe: boolean;
}

export const servicoPorId = (id: string): ServicoAgendavel | undefined =>
  servicosAgendaveis.find((s) => s.id === id);

/** Gatos seguem a coluna Pequeno, qualquer que seja o porte escolhido. */
export const porteCobrado = (especie: Especie, porte: Porte): Porte =>
  especie === 'gato' ? 'pequeno' : porte;

export const precoDoServico = (servico: ServicoAgendavel, especie: Especie, porte: Porte): Centavos =>
  typeof servico.preco === 'number' ? servico.preco : servico.preco[porteCobrado(especie, porte)];

const comMinuscula = (texto: string) => texto.charAt(0).toLowerCase() + texto.slice(1);

export function resumir(escolha: {
  servico: string;
  especie: Especie;
  porte: Porte;
  levaETraz: boolean;
  reservados: readonly string[];
}): Resumo {
  const servico = servicoPorId(escolha.servico);
  const itens: ItemDoResumo[] = [];
  if (servico) {
    itens.push({
      rotulo: servico.nome,
      valor: precoDoServico(servico, escolha.especie, escolha.porte),
    });
  }
  if (escolha.levaETraz) itens.push({ rotulo: 'Leva e traz', valor: precoDoLevaETraz });
  for (const produto of produtos) {
    if (escolha.reservados.includes(produto.id)) {
      itens.push({ rotulo: `Reservado na loja: ${comMinuscula(produto.nome)}`, valor: produto.preco });
    }
  }
  return {
    itens,
    total: itens.reduce((soma, item) => soma + item.valor, 0),
    aPartirDe: servico?.aPartirDe ?? false,
  };
}
