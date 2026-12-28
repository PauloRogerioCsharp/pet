export type Porte = 'pequeno' | 'medio' | 'grande';
export type Especie = 'cao' | 'gato';
export type Animal = 'caes' | 'gatos' | 'outros';
export type FiltroDaLoja = 'todos' | Animal;

/** Valores em centavos, para a soma não depender de ponto flutuante. */
export type Centavos = number;

export interface ServicoAgendavel {
  id: string;
  nome: string;
  /** Preço por porte, ou um só para todos. */
  preco: Record<Porte, Centavos> | Centavos;
  /** O valor final depende do atendimento: o resumo mostra "a partir de". */
  aPartirDe?: boolean;
  duracaoMin: number;
  /** Última entrada, em minutos do dia (creche: o pet passa o dia). */
  entradaAte?: number;
}

export type ArteDoProduto =
  | 'racao'
  | 'xampu'
  | 'coleira'
  | 'arranhador'
  | 'areia'
  | 'bola'
  | 'cama'
  | 'aquario';

export interface Produto {
  id: string;
  nome: string;
  medida: string;
  preco: Centavos;
  animais: Animal[];
  arte: ArteDoProduto;
  cor: string;
}

/** Abertura e fechamento em minutos do dia. */
export interface Expediente {
  abre: number;
  fecha: number;
}

export interface DadosDoAgendamento {
  pet: string;
  tutor: string;
  especie: Especie;
  porte: Porte;
  servico: string;
  telefone: string;
  /** Dia no formato AAAA-MM-DD, no fuso do navegador. */
  dia: string;
  /** Minutos do dia, ou null enquanto não há escolha. */
  horario: number | null;
  levaETraz: boolean;
}
