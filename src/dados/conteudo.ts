/**
 * Todo o conteúdo da página: textos, preços, produtos e horários.
 * A loja, os preços, os produtos e os contatos são fictícios.
 */
import { formatarHora, formatarPrecoCurto } from '../dominio/formato';
import type {
  Centavos,
  Especie,
  Expediente,
  FiltroDaLoja,
  Porte,
  Produto,
  ServicoAgendavel,
} from '../dominio/tipos';

const hora = (h: number, min = 0) => h * 60 + min;

// Funcionamento

const semana: Expediente = { abre: hora(8), fecha: hora(19) };
const sabado: Expediente = { abre: hora(8), fecha: hora(17) };

/** Índice de Date.getDay(): 0 é domingo. Feriado fecha em qualquer dia. */
export const expedientePorDiaDaSemana: readonly (Expediente | null)[] = [
  null, semana, semana, semana, semana, semana, sabado,
];

export const horariosDeEntrada = [hora(8), hora(9), hora(10, 30), hora(13), hora(14, 30), hora(16)];

/** Agenda fictícia: os horários já tomados em cada dia da semana. */
export const horariosOcupados: Readonly<Record<number, readonly number[]>> = {
  1: [hora(10, 30)],
  2: [hora(8), hora(13)],
  3: [hora(14, 30)],
  4: [hora(9), hora(16)],
  5: [hora(13), hora(14, 30)],
  6: [hora(9), hora(10, 30)],
};

const faixa = ({ abre, fecha }: Expediente) => `${formatarHora(abre)} às ${formatarHora(fecha)}`;

// Preços

export const precoDoLevaETraz: Centavos = 2000;

export const portes: readonly { id: Porte; nome: string; faixa: string }[] = [
  { id: 'pequeno', nome: 'Pequeno', faixa: 'até 10 kg' },
  { id: 'medio', nome: 'Médio', faixa: '10 a 25 kg' },
  { id: 'grande', nome: 'Grande', faixa: 'acima de 25 kg' },
];

type ServicoPorPorte = ServicoAgendavel & { preco: Record<Porte, Centavos> };

const banho: ServicoPorPorte = {
  id: 'banho',
  nome: 'Banho',
  preco: { pequeno: 5500, medio: 7000, grande: 9500 },
  duracaoMin: 60,
};

/** As linhas da tabela de preços por porte. */
export const servicosPorPorte: readonly ServicoPorPorte[] = [
  banho,
  {
    id: 'banho-tosa-higienica',
    nome: 'Banho e tosa higiênica',
    preco: { pequeno: 8500, medio: 10500, grande: 13500 },
    duracaoMin: 100,
  },
  {
    id: 'banho-tosa-completa',
    nome: 'Banho e tosa completa',
    preco: { pequeno: 12000, medio: 15000, grande: 19500 },
    duracaoMin: 150,
  },
  {
    id: 'hidratacao',
    nome: 'Hidratação do pelo',
    preco: { pequeno: 3000, medio: 4000, grande: 5500 },
    duracaoMin: 30,
  },
  {
    id: 'unhas',
    nome: 'Corte de unhas',
    preco: { pequeno: 2000, medio: 2000, grande: 2500 },
    duracaoMin: 15,
  },
];

const precoDaTosa: Centavos = 4500;
const precoDaConsulta: Centavos = 14000;
const precoDaVacina: Centavos = 8000;
const precoDaCreche: Centavos = 7500;

export const servicosAgendaveis: readonly ServicoAgendavel[] = [
  ...servicosPorPorte,
  { id: 'tosa', nome: 'Tosa', preco: precoDaTosa, aPartirDe: true, duracaoMin: 90 },
  { id: 'consulta', nome: 'Consulta veterinária', preco: precoDaConsulta, duracaoMin: 40 },
  { id: 'vacina', nome: 'Vacina', preco: precoDaVacina, aPartirDe: true, duracaoMin: 15 },
  {
    id: 'creche',
    nome: 'Creche no quintal',
    preco: precoDaCreche,
    duracaoMin: 8 * 60,
    entradaAte: hora(9),
  },
];

// Topo, contato e rodapé

export const loja = {
  nome: 'Quintal Pet',
  resumo: 'Banho, tosa, veterinário, creche e loja.',
  endereco: 'Rua do Exemplo, 120',
  bairro: 'Bairro Modelo',
  telefone: '(00) 0000-0000',
  email: 'contato@exemplo.com',
};

export const avisoDeHorario = `Segunda a sexta, ${faixa(semana)}. Sábado, ${faixa(sabado)}`;

export const menu = [
  { texto: 'Serviços', destino: '#servicos' },
  { texto: 'Preços', destino: '#precos' },
  { texto: 'Loja', destino: '#loja' },
  { texto: 'Dúvidas', destino: '#duvidas' },
  { texto: 'Como chegar', destino: '#visita' },
];

export const textosDoTopo = {
  pular: 'Pular para o conteúdo',
  agendar: 'Agendar',
  menu: 'Menu',
  navegacao: 'Principal',
};

export const rodape: readonly {
  titulo: string;
  links: readonly { texto: string; destino: string; filtro?: FiltroDaLoja }[];
}[] = [
  {
    titulo: 'Atendimento',
    links: [
      { texto: 'Serviços', destino: '#servicos' },
      { texto: 'Preços', destino: '#precos' },
      { texto: 'Agendar', destino: '#agendar' },
    ],
  },
  {
    titulo: 'Loja',
    links: [
      { texto: 'Cães', destino: '#loja', filtro: 'caes' },
      { texto: 'Gatos', destino: '#loja', filtro: 'gatos' },
      { texto: 'Outros', destino: '#loja', filtro: 'outros' },
    ],
  },
  {
    titulo: 'Visita',
    links: [
      { texto: 'Como chegar', destino: '#visita' },
      { texto: 'Horários', destino: '#horarios' },
      { texto: 'Dúvidas', destino: '#duvidas' },
    ],
  },
];

export const avisoDeDemonstracao =
  'Site de demonstração: a loja, os preços, os produtos e os contatos são fictícios.';

// Seções

export const abertura = {
  titulo: 'Banho, tosa e veterinário no mesmo quintal',
  texto:
    'Seu cão ou gato chega, brinca, toma banho e volta para casa cheiroso. Você marca a hora em um minuto e acompanha tudo.',
  agendar: 'Agendar um horário',
  precos: 'Ver preços por porte',
  fatos: [
    { titulo: 'Sem gaiola', texto: 'secagem na toalha e no sopro' },
    { titulo: 'Leva e traz', texto: 'até 8 km da loja' },
    { titulo: 'Hora marcada', texto: 'sem fila na recepção' },
  ],
  ilustracao:
    'Um cão caramelo, um gato na cerca e um cão claro num quintal com varal de toalhas e banheira',
};

export type IconeDoServico = 'banho' | 'tosa' | 'consulta' | 'vacina' | 'creche' | 'leva';

export const servicos: {
  titulo: string;
  texto: string;
  itens: { icone: IconeDoServico; nome: string; texto: string; tempo: string; preco: string }[];
} = {
  titulo: 'O que fazemos por aqui',
  texto: 'Todo atendimento é com hora marcada, e você recebe um aviso quando ele estiver pronto.',
  itens: [
    {
      icone: 'banho',
      nome: 'Banho',
      texto: 'Água morna, xampu neutro, ouvido limpo e secagem sem gaiola.',
      tempo: '1h',
      preco: `a partir de ${formatarPrecoCurto(banho.preco.pequeno)}`,
    },
    {
      icone: 'tosa',
      nome: 'Tosa',
      texto: 'Higiênica, na máquina ou na tesoura, conforme a raça e o seu gosto.',
      tempo: '1h30',
      preco: `a partir de ${formatarPrecoCurto(precoDaTosa)}`,
    },
    {
      icone: 'consulta',
      nome: 'Consulta veterinária',
      texto: 'Clínica geral com hora marcada e retorno em até 15 dias.',
      tempo: '40 min',
      preco: formatarPrecoCurto(precoDaConsulta),
    },
    {
      icone: 'vacina',
      nome: 'Vacinas',
      texto: 'Aplicação com carteirinha atualizada e lembrete da próxima dose.',
      tempo: '15 min',
      preco: `a partir de ${formatarPrecoCurto(precoDaVacina)}`,
    },
    {
      icone: 'creche',
      nome: 'Creche no quintal',
      texto: 'Dia de brincadeira em grupos separados por porte e energia.',
      tempo: 'dia todo',
      preco: `${formatarPrecoCurto(precoDaCreche)} por dia`,
    },
    {
      icone: 'leva',
      nome: 'Leva e traz',
      texto: 'Buscamos e devolvemos em casa, em caixa de transporte presa.',
      tempo: 'até 8 km',
      preco: formatarPrecoCurto(precoDoLevaETraz),
    },
  ],
};

export const textosDosPrecos = {
  titulo: 'Preço pelo porte, sem surpresa',
  texto:
    'Escolha o porte para destacar a coluna. Pelo muito embolado pode pedir mais tempo; se for o caso, avisamos antes de começar.',
  grupo: 'Porte destacado na tabela',
  tabela: 'Preço de cada serviço por porte',
  servico: 'Serviço',
  nota: 'Gatos seguem a coluna Pequeno.',
};

export const textosDaLoja = {
  titulo: 'Reserve e retire na loja',
  grupo: 'Filtrar por animal',
  reservar: 'Reservar',
  reservado: 'Reservado',
  desfazer: 'Desfazer reserva',
};

export const filtrosDaLoja: readonly { id: FiltroDaLoja; nome: string }[] = [
  { id: 'todos', nome: 'Todos' },
  { id: 'caes', nome: 'Cães' },
  { id: 'gatos', nome: 'Gatos' },
  { id: 'outros', nome: 'Outros' },
];

export const produtos: readonly Produto[] = [
  { id: 'racao-caes', nome: 'Ração cães adultos', medida: '3 kg', preco: 6490, animais: ['caes'], arte: 'racao', cor: '#e4572e' },
  { id: 'xampu', nome: 'Xampu neutro', medida: '500 ml', preco: 2490, animais: ['caes', 'gatos'], arte: 'xampu', cor: '#4aa3c7' },
  { id: 'coleira', nome: 'Coleira ajustável', medida: 'tamanho M', preco: 3200, animais: ['caes'], arte: 'coleira', cor: '#e4572e' },
  { id: 'arranhador', nome: 'Arranhador com base', medida: '45 cm', preco: 8900, animais: ['gatos'], arte: 'arranhador', cor: '#3e8e5a' },
  { id: 'areia', nome: 'Areia higiênica', medida: '4 kg', preco: 1850, animais: ['gatos'], arte: 'areia', cor: '#4aa3c7' },
  { id: 'bola', nome: 'Bola que não fura', medida: '7 cm', preco: 2100, animais: ['caes'], arte: 'bola', cor: '#3e8e5a' },
  { id: 'cama', nome: 'Cama lavável', medida: '60 cm', preco: 11900, animais: ['caes', 'gatos'], arte: 'cama', cor: '#1b2a41' },
  { id: 'racao-peixes', nome: 'Ração para peixes', medida: '50 g', preco: 1290, animais: ['outros'], arte: 'aquario', cor: '#e4572e' },
];

export const diaDeBanho = {
  titulo: 'Como é um dia de banho',
  texto: 'Um exemplo com entrada às 9h, para um cão de porte médio.',
  passos: [
    { hora: '9h00', iso: '09:00', titulo: 'Chegada', texto: 'Conferimos pelo, pele e ouvidos com você e anotamos o que ele não gosta.' },
    { hora: '9h15', iso: '09:15', titulo: 'Banho', texto: 'Água morna e xampu neutro. Quem tem alergia usa o produto que você trouxer.' },
    { hora: '9h50', iso: '09:50', titulo: 'Secagem e tosa', texto: 'Toalha, sopro morno e tesoura, com pausa se ele ficar nervoso.' },
    { hora: '10h40', iso: '10:40', titulo: 'Pronto', texto: 'Avisamos você e ele espera no quintal, na sombra e com água.' },
  ],
};

export const especies: readonly { id: Especie; nome: string }[] = [
  { id: 'cao', nome: 'Cão' },
  { id: 'gato', nome: 'Gato' },
];

export const textosDoAgendamento = {
  titulo: 'Agende um horário',
  texto: 'Preencha os dados do seu pet. O resumo mostra o valor antes de você confirmar.',
  rotulos: {
    pet: 'Nome do pet',
    tutor: 'Seu nome',
    especie: 'Espécie',
    porte: 'Porte',
    servico: 'Serviço',
    telefone: 'Telefone',
    dia: 'Dia',
    horario: 'Horário',
    levaETraz: `Quero o leva e traz (${formatarPrecoCurto(precoDoLevaETraz)})`,
  },
  exemplos: { pet: 'Nome do cão ou gato', tutor: 'Nome do tutor', telefone: '(00) 00000-0000' },
  porteDoGato: 'Gatos seguem o preço do porte Pequeno.',
  erros: {
    pet: 'Diga o nome do pet.',
    tutor: 'Diga o seu nome.',
    servico: 'Escolha um serviço da lista.',
    telefone: 'Use o DDD e o número, com 10 ou 11 dígitos.',
    dia: 'Escolha um dia a partir de hoje.',
    diaFechado: 'A loja fecha aos domingos e feriados. Escolha outro dia.',
    horario: 'Escolha um dos horários livres.',
  },
  resumo: 'Resumo do agendamento',
  resumoPet: 'Pet',
  resumoQuando: 'Quando',
  total: 'Total',
  totalAPartirDe: 'Total a partir de',
  confirmar: 'Confirmar agendamento',
  pagamento: 'O pagamento é feito na loja. Para desmarcar, avise até 2 horas antes.',
  confirmado: 'Agendamento simulado',
  demonstracao:
    'Esta é uma demonstração: nenhum dado foi enviado nem guardado, e o horário não foi marcado de verdade.',
  novo: 'Fazer outro agendamento',
};

export const duvidas = {
  titulo: 'Dúvidas de quem vem pela primeira vez',
  itens: [
    {
      pergunta: 'Precisa estar com as vacinas em dia?',
      resposta:
        'Sim. Traga a carteirinha na primeira visita. Se faltar alguma dose, dá para aplicar aqui no mesmo dia, depois da consulta.',
    },
    {
      pergunta: 'Posso ficar junto durante o banho?',
      resposta:
        'Você participa da chegada, quando conferimos pelo, pele e ouvidos. No banho ele fica só com a equipe, para não se agitar. Você pode esperar na loja ou sair: avisamos quando ele estiver pronto.',
    },
    {
      pergunta: 'Vocês atendem gatos?',
      resposta:
        'Sim, em todos os serviços. No banho e na tosa, gatos seguem a coluna Pequeno da tabela, qualquer que seja o peso. Traga o seu em caixa de transporte.',
    },
    {
      pergunta: 'E se o meu cão for idoso ou tiver medo?',
      resposta:
        'Conte para a equipe na chegada, e anotamos o que ele não gosta. Vamos no ritmo dele, com pausa se ficar nervoso, e a secagem é na toalha e no sopro, sem gaiola. Se ele tiver algum problema de saúde, marque antes uma consulta veterinária.',
    },
    {
      pergunta: 'Como funciona o leva e traz?',
      resposta: `Buscamos e devolvemos em casa, em caixa de transporte presa, até 8 km da loja. Custa ${formatarPrecoCurto(precoDoLevaETraz)}, ida e volta. É só marcar a opção no agendamento.`,
    },
  ],
};

export const comoChegar = {
  titulo: 'Venha conhecer o quintal',
  acesso: 'Estacionamento na porta e entrada sem degrau.',
  tabela: 'Horário de funcionamento',
  horarios: [
    { dias: 'Segunda a sexta', horario: faixa(semana) },
    { dias: 'Sábado', horario: faixa(sabado) },
    { dias: 'Domingo e feriado', horario: 'fechado' },
  ],
  rua: 'Rua do Exemplo',
  praca: 'Praça Modelo',
  mapa: 'Mapa ilustrado: a loja fica na Rua do Exemplo, perto da Praça Modelo',
};
