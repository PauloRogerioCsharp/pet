import type { Centavos } from './tipos';

const comCentavos = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });
const semCentavos = new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL',
  maximumFractionDigits: 0,
});

/** "R$ 105,00" */
export const formatarPreco = (valor: Centavos) => comCentavos.format(valor / 100);

/** "R$ 105" quando o valor é redondo; senão, com os centavos. */
export const formatarPrecoCurto = (valor: Centavos) =>
  valor % 100 === 0 ? semCentavos.format(valor / 100) : formatarPreco(valor);

/** 540 vira "9h"; 630 vira "10h30". */
export function formatarHora(minutos: number): string {
  const resto = minutos % 60;
  return `${Math.floor(minutos / 60)}h${resto ? String(resto).padStart(2, '0') : ''}`;
}

export const soDigitos = (texto: string) => texto.replace(/\D/g, '');

/** Formata um telefone completo; o que está incompleto volta como foi digitado. */
export function formatarTelefone(texto: string): string {
  const partes = /^(\d{2})(\d{4,5})(\d{4})$/.exec(soDigitos(texto));
  return partes ? `(${partes[1]}) ${partes[2]}-${partes[3]}` : texto;
}
