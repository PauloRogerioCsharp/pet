import { describe, expect, it } from 'vitest';
import { produtos } from '../dados/conteudo';
import { alternarReserva, filtrarProdutos } from '../dominio/loja';
import type { FiltroDaLoja } from '../dominio/tipos';

const ids = (filtro: FiltroDaLoja) => filtrarProdutos(produtos, filtro).map((p) => p.id);

describe('filtro da loja', () => {
  it('mostra tudo em Todos', () => {
    expect(ids('todos')).toHaveLength(8);
  });

  it('põe o produto de cães e gatos nos dois filtros', () => {
    expect(ids('caes')).toEqual(['racao-caes', 'xampu', 'coleira', 'bola', 'cama']);
    expect(ids('gatos')).toEqual(['xampu', 'arranhador', 'areia', 'cama']);
  });

  it('deixa em Outros só o que não é de cão nem de gato', () => {
    expect(ids('outros')).toEqual(['racao-peixes']);
  });
});

describe('reserva', () => {
  it('reserva e desfaz sem mexer nos outros nem na lista recebida', () => {
    const antes = ['bola'];
    const depois = alternarReserva(antes, 'xampu');
    expect(depois).toEqual(['bola', 'xampu']);
    expect(alternarReserva(depois, 'bola')).toEqual(['xampu']);
    expect(antes).toEqual(['bola']);
  });
});
