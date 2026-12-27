import type { FiltroDaLoja, Produto } from './tipos';

/** Produto de mais de um animal aparece no filtro de cada um deles. */
export const filtrarProdutos = (produtos: readonly Produto[], filtro: FiltroDaLoja): Produto[] =>
  produtos.filter((p) => filtro === 'todos' || p.animais.includes(filtro));

/** Reserva o produto ou, se já estava reservado, desfaz. */
export const alternarReserva = (reservados: readonly string[], id: string): string[] =>
  reservados.includes(id) ? reservados.filter((r) => r !== id) : [...reservados, id];
