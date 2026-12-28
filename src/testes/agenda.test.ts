import { describe, expect, it } from 'vitest';
import { servicosAgendaveis } from '../dados/conteudo';
import {
  deIso,
  diasDisponiveis,
  ehFeriado,
  expedienteDe,
  formatarDia,
  formatarQuando,
  horariosDe,
} from '../dominio/calendario';
import { servicoPorId } from '../dominio/calculo';
import { formatarTelefone } from '../dominio/formato';
import type { DadosDoAgendamento } from '../dominio/tipos';
import { validar } from '../dominio/validacao';

const DOMINGO = new Date(2026, 11, 27, 10, 0);
const TERCA = '2026-12-29';

const servico = (id: string) => {
  const achado = servicoPorId(id);
  if (!achado) throw new Error(`Serviço ${id} não existe`);
  return achado;
};
const higienica = servico('banho-tosa-higienica');
const livres = (iso: string, id: string, agora = DOMINGO) =>
  horariosDe(iso, servico(id), agora)
    .filter((h) => h.disponivel)
    .map((h) => h.minutos);

describe('dias oferecidos', () => {
  it('começa no primeiro dia aberto e pula domingo e feriado', () => {
    const dias = diasDisponiveis(higienica, DOMINGO);
    expect(dias.slice(0, 5)).toEqual([
      '2026-12-28', '2026-12-29', '2026-12-30', '2026-12-31', '2027-01-02',
    ]);
    expect(dias).toHaveLength(12);
  });

  it('em um ano inteiro, nenhum serviço oferece dia passado, fechado ou horário fora do expediente', () => {
    const violacoes: string[] = [];
    let conferidos = 0;
    for (let i = 0; i < 365; i += 5) {
      const agora = new Date(2027, 0, 1 + i, 15, 0);
      for (const s of servicosAgendaveis) {
        for (const iso of diasDisponiveis(s, agora)) {
          const data = deIso(iso);
          const expediente = data && expedienteDe(data);
          if (!data || !expediente || data.getDay() === 0) {
            violacoes.push(`${iso}: loja fechada`);
            continue;
          }
          for (const h of horariosDe(iso, s, agora).filter((x) => x.disponivel)) {
            conferidos++;
            const inicio = new Date(data.getFullYear(), data.getMonth(), data.getDate(), 0, h.minutos);
            const dentro = h.minutos >= expediente.abre && h.minutos + s.duracaoMin <= expediente.fecha;
            if (inicio <= agora || !dentro) violacoes.push(`${iso} ${h.minutos} ${s.id}`);
          }
        }
      }
    }
    expect(violacoes).toEqual([]);
    expect(conferidos).toBeGreaterThan(10_000);
  });

  it('deixa de oferecer hoje quando não há mais horário', () => {
    expect(diasDisponiveis(higienica, new Date(2026, 11, 29, 14, 0))[0]).toBe(TERCA);
    expect(diasDisponiveis(higienica, new Date(2026, 11, 29, 16, 0))[0]).toBe('2026-12-30');
  });

  it('reconhece os feriados fixos e a Sexta-feira Santa', () => {
    expect(ehFeriado(new Date(2027, 0, 1))).toBe(true);
    expect(ehFeriado(new Date(2026, 3, 3))).toBe(true);
    expect(ehFeriado(new Date(2027, 2, 26))).toBe(true);
    expect(ehFeriado(new Date(2026, 11, 29))).toBe(false);
  });
});

describe('horários oferecidos', () => {
  it('risca os ocupados da terça, como na proposta', () => {
    expect(horariosDe(TERCA, higienica, DOMINGO)).toEqual([
      { minutos: 480, disponivel: false },
      { minutos: 540, disponivel: true },
      { minutos: 630, disponivel: true },
      { minutos: 780, disponivel: false },
      { minutos: 870, disponivel: true },
      { minutos: 960, disponivel: true },
    ]);
  });

  it('risca os que já passaram hoje', () => {
    expect(livres(TERCA, 'banho', new Date(2026, 11, 29, 10, 30))).toEqual([870, 960]);
  });

  it('no sábado, só oferece o que termina até as 17h', () => {
    const sabado = '2027-01-02';
    expect(livres(sabado, 'banho')).toContain(960);
    expect(livres(sabado, 'banho-tosa-higienica')).not.toContain(960);
  });

  it('na creche, a entrada é só até as 9h', () => {
    expect(livres('2026-12-30', 'creche')).toEqual([480, 540]);
  });

  it('não oferece nada em domingo, feriado ou dia que não existe', () => {
    for (const iso of ['2027-01-03', '2027-01-01', '2027-02-30', '']) {
      expect(horariosDe(iso, higienica, DOMINGO)).toEqual([]);
    }
  });
});

describe('validação', () => {
  const dados: DadosDoAgendamento = {
    pet: 'Paçoca',
    tutor: 'Tutor de exemplo',
    especie: 'cao',
    porte: 'medio',
    servico: 'banho-tosa-higienica',
    telefone: '(00) 00000-0000',
    dia: TERCA,
    horario: 540,
    levaETraz: true,
  };
  const camposComErro = (mudanca: Partial<DadosDoAgendamento>, agora = DOMINGO) =>
    Object.keys(validar({ ...dados, ...mudanca }, agora));

  it('aceita o agendamento completo', () => {
    expect(camposComErro({})).toEqual([]);
  });

  it.each([
    ['pet', { pet: '   ' }],
    ['tutor', { tutor: ' a ' }],
    ['telefone', { telefone: '99999-9999' }],
    ['telefone', { telefone: '' }],
    ['telefone', { telefone: '(00) 00000-00000' }],
    ['servico', { servico: 'inexistente' }],
    ['horario', { horario: null }],
    ['horario', { horario: 480 }],
    ['horario', { horario: 1200 }],
    ['dia', { dia: '' }],
    ['dia', { dia: '2026-12-26' }],
    ['dia', { dia: '2027-01-03' }],
    ['dia', { dia: '2027-01-01' }],
  ])('recusa %s em %o', (campo, mudanca) => {
    expect(camposComErro(mudanca)).toEqual([campo]);
  });

  it('recusa o horário que passou enquanto a página estava aberta', () => {
    expect(camposComErro({}, new Date(2026, 11, 29, 9, 0))).toEqual(['horario']);
  });
});

describe('formatos', () => {
  it('escreve o dia e o quando em português', () => {
    expect(formatarDia(TERCA)).toBe('Terça, 29 de dezembro');
    expect(formatarQuando(TERCA, 540)).toBe('Ter., 29/12, às 9h');
    expect(formatarQuando(TERCA, 630)).toBe('Ter., 29/12, às 10h30');
    expect(formatarQuando(TERCA, null)).toBe('Ter., 29/12, escolha o horário');
  });

  it('formata o telefone completo e não mexe no incompleto', () => {
    expect(formatarTelefone('00000000000')).toBe('(00) 00000-0000');
    expect(formatarTelefone('0000000000')).toBe('(00) 0000-0000');
    expect(formatarTelefone('000')).toBe('000');
  });
});
