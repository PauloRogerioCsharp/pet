import { describe, expect, it } from 'vitest';
import { servicosPorPorte } from '../dados/conteudo';
import { resumir } from '../dominio/calculo';
import { formatarPreco, formatarPrecoCurto } from '../dominio/formato';

const escolha = {
  servico: 'banho-tosa-higienica',
  especie: 'cao',
  porte: 'medio',
  levaETraz: true,
  reservados: ['xampu'],
} as const;

describe('resumo do agendamento', () => {
  it('soma serviço, porte, leva e traz e reservados, como na proposta', () => {
    const resumo = resumir(escolha);
    expect(resumo.itens).toEqual([
      { rotulo: 'Banho e tosa higiênica', valor: 10500 },
      { rotulo: 'Leva e traz', valor: 2000 },
      { rotulo: 'Reservado na loja: xampu neutro', valor: 2490 },
    ]);
    expect(resumo.total).toBe(14990);
    expect(resumo.aPartirDe).toBe(false);
  });

  it.each([
    ['pequeno', 8500],
    ['medio', 10500],
    ['grande', 13500],
  ] as const)('cobra o preço do porte %s', (porte, total) => {
    expect(resumir({ ...escolha, porte, levaETraz: false, reservados: [] }).total).toBe(total);
  });

  it('cobra a coluna Pequeno para gato em todos os serviços por porte', () => {
    for (const servico of servicosPorPorte) {
      const { total } = resumir({
        servico: servico.id,
        especie: 'gato',
        porte: 'grande',
        levaETraz: false,
        reservados: [],
      });
      expect(total).toBe(servico.preco.pequeno);
    }
  });

  it('não muda com o porte o serviço de preço único', () => {
    const consulta = { ...escolha, servico: 'consulta', levaETraz: false, reservados: [] };
    expect(resumir({ ...consulta, porte: 'pequeno' }).total).toBe(14000);
    expect(resumir({ ...consulta, porte: 'grande' }).total).toBe(14000);
  });

  it('avisa quando o preço do serviço é só o ponto de partida', () => {
    expect(resumir({ ...escolha, servico: 'vacina' }).aPartirDe).toBe(true);
  });

  it('soma vários reservados sem erro de centavos', () => {
    const { total } = resumir({
      ...escolha,
      levaETraz: false,
      reservados: ['racao-caes', 'xampu', 'racao-peixes'],
    });
    expect(total).toBe(10500 + 6490 + 2490 + 1290);
  });
});

describe('formato do preço', () => {
  const semEspacoFixo = (texto: string) => texto.replace(/\s/g, ' ');

  it('usa reais, com centavos só quando precisa na forma curta', () => {
    expect(semEspacoFixo(formatarPreco(14990))).toBe('R$ 149,90');
    expect(semEspacoFixo(formatarPrecoCurto(5500))).toBe('R$ 55');
    expect(semEspacoFixo(formatarPrecoCurto(5550))).toBe('R$ 55,50');
  });
});
