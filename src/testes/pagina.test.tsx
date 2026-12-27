// @vitest-environment jsdom
import { cleanup, configure, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { App } from '../App';
import { avisoDeDemonstracao, textosDoAgendamento } from '../dados/conteudo';

// O CSS não entra nos testes, então medir a visibilidade a cada busca só os deixaria lentos.
// O que some da tela por CSS (o menu no celular) é conferido no navegador.
configure({ defaultHidden: true });

let agora: Date;
const usuario = userEvent.setup({ pointerEventsCheck: 0 });

const resumo = () => screen.getByRole('complementary', { name: 'Resumo do agendamento' });
const total = () =>
  within(resumo()).getByText(/^Total/).nextElementSibling?.textContent?.replace(/\s/g, ' ');
const campo = (nome: string) => screen.getByLabelText<HTMLInputElement>(nome);
const confirmar = () => usuario.click(screen.getByRole('button', { name: 'Confirmar agendamento' }));

/** Cola em vez de digitar: um redesenho por campo, não um por letra. */
async function escrever(nome: string, texto: string) {
  await usuario.click(campo(nome));
  await usuario.paste(texto);
}

async function preencher() {
  await escrever('Nome do pet', 'Paçoca');
  await escrever('Seu nome', 'Tutor de exemplo');
  await escrever('Telefone', '00000000000');
  await usuario.selectOptions(campo('Dia'), 'Terça, 29 de dezembro');
  await usuario.click(screen.getByRole('radio', { name: '9h' }));
}

beforeEach(() => {
  agora = new Date(2026, 11, 27, 10, 0);
  render(<App relogio={() => agora} />);
});
afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe('página', () => {
  it('mostra as seções na ordem da proposta e o aviso de demonstração', () => {
    expect(screen.getAllByRole('heading', { level: 2 }).map((h) => h.textContent)).toEqual([
      'O que fazemos por aqui',
      'Preço pelo porte, sem surpresa',
      'Reserve e retire na loja',
      'Como é um dia de banho',
      'Agende um horário',
      'Dúvidas de quem vem pela primeira vez',
      'Venha conhecer o quintal',
    ]);
    expect(within(screen.getByRole('contentinfo')).getByText(avisoDeDemonstracao)).toBeTruthy();
  });

  it('leva todos os links internos a um destino que existe', () => {
    for (const link of screen.getAllByRole<HTMLAnchorElement>('link')) {
      const destino = link.getAttribute('href') ?? '';
      expect(destino).toMatch(/^#/);
      expect(document.querySelector(destino), destino).not.toBeNull();
    }
  });

  it('abre o menu, fecha com Esc devolvendo o foco, e fecha ao escolher', async () => {
    const botao = screen.getByRole('button', { name: 'Menu' });
    await usuario.click(botao);
    expect(botao.getAttribute('aria-expanded')).toBe('true');
    await usuario.tab();
    await usuario.keyboard('{Escape}');
    expect(botao.getAttribute('aria-expanded')).toBe('false');
    expect(document.activeElement).toBe(botao);
    await usuario.click(botao);
    await usuario.click(within(screen.getByRole('banner')).getByRole('link', { name: 'Loja' }));
    expect(botao.getAttribute('aria-expanded')).toBe('false');
  });

  it('destaca a coluna do porte e o leva para o agendamento', async () => {
    const cabecalho = (nome: RegExp) => screen.getByRole('columnheader', { name: nome });
    expect(cabecalho(/^Médio/).className).toBe('destacada');
    await usuario.click(screen.getByRole('radio', { name: /^Grande/ }));
    expect(cabecalho(/^Grande/).className).toBe('destacada');
    expect(cabecalho(/^Médio/).className).toBe('');
    expect(campo('Porte').value).toBe('grande');
    expect(total()).toBe('R$ 135,00');
  });

  it('tem as cinco dúvidas respondidas, com a primeira aberta', () => {
    const itens = [...document.querySelectorAll('details')];
    expect(itens.map((d) => d.open)).toEqual([true, false, false, false, false]);
    for (const item of itens) expect(item.querySelector('p')?.textContent).toMatch(/\.$/);
  });
});

describe('loja', () => {
  const cartoes = () => within(document.querySelector<HTMLElement>('#loja')!).getAllByRole('article');

  it('filtra pelos botões e pelos links do rodapé', async () => {
    await usuario.click(screen.getByRole('button', { name: 'Gatos' }));
    expect(cartoes()).toHaveLength(4);
    await usuario.click(within(screen.getByRole('contentinfo')).getByRole('link', { name: 'Outros' }));
    expect(cartoes()).toHaveLength(1);
    expect(screen.getByRole('button', { name: 'Outros' }).getAttribute('aria-pressed')).toBe('true');
  });

  it('reserva, soma no resumo mesmo fora do filtro, e desfaz', async () => {
    await usuario.click(screen.getByRole('button', { name: 'Reservar Xampu neutro' }));
    await usuario.click(screen.getByRole('button', { name: 'Outros' }));
    expect(total()).toBe('R$ 129,90');
    await usuario.click(screen.getByRole('button', { name: 'Todos' }));
    await usuario.click(screen.getByRole('button', { name: /Reservado Xampu neutro/ }));
    expect(total()).toBe('R$ 105,00');
  });
});

describe('agendamento', () => {
  it('chega ao total da proposta', async () => {
    await usuario.click(screen.getByRole('button', { name: 'Reservar Xampu neutro' }));
    await preencher();
    await usuario.click(screen.getByRole('checkbox', { name: /leva e traz/ }));
    expect(total()).toBe('R$ 149,90');
    expect(within(resumo()).getByText('Paçoca, cão médio')).toBeTruthy();
    expect(within(resumo()).getByText('Ter., 29/12, às 9h')).toBeTruthy();
  });

  it('cobra Pequeno para gato e trava o porte', async () => {
    await usuario.selectOptions(campo('Espécie'), 'Gato');
    expect(campo('Porte').disabled).toBe(true);
    expect(campo('Porte').value).toBe('pequeno');
    expect(total()).toBe('R$ 85,00');
  });

  it('aponta os erros, liga cada um ao campo e leva o foco ao primeiro', async () => {
    await confirmar();
    const { erros } = textosDoAgendamento;
    for (const texto of [erros.pet, erros.tutor, erros.telefone, erros.horario]) {
      expect(screen.getByText(texto)).toBeTruthy();
    }
    const pet = campo('Nome do pet');
    expect(document.activeElement).toBe(pet);
    expect(document.getElementById(pet.getAttribute('aria-describedby') ?? '')?.textContent).toBe(erros.pet);
    await escrever('Nome do pet', 'Paçoca');
    expect(screen.queryByText(erros.pet)).toBeNull();
  });

  it('solta o horário que o novo serviço não permite', async () => {
    await usuario.selectOptions(campo('Dia'), 'Terça, 29 de dezembro');
    await usuario.click(screen.getByRole('radio', { name: '16h' }));
    await usuario.selectOptions(campo('Serviço'), 'Creche no quintal');
    expect(screen.queryByRole('radio', { name: '16h' })).toBeNull();
    expect(within(resumo()).getByText('Ter., 29/12, escolha o horário')).toBeTruthy();
  });

  it('não confirma o horário que passou com a página aberta', async () => {
    await preencher();
    agora = new Date(2026, 11, 29, 9, 30);
    await confirmar();
    expect(screen.queryByText(textosDoAgendamento.confirmado)).toBeNull();
    expect(screen.getByText(textosDoAgendamento.erros.horario)).toBeTruthy();
  });

  it('confirma na tela como demonstração, sem enviar nem guardar nada, e recomeça', async () => {
    const buscar = vi.fn();
    vi.stubGlobal('fetch', buscar);
    const abrirXhr = vi.spyOn(XMLHttpRequest.prototype, 'open');
    const guardar = vi.spyOn(Storage.prototype, 'setItem');

    await usuario.click(screen.getByRole('button', { name: 'Reservar Xampu neutro' }));
    await preencher();
    await confirmar();

    const titulo = screen.getByRole('heading', { name: textosDoAgendamento.confirmado });
    expect(document.activeElement).toBe(titulo);
    expect(screen.getByText(textosDoAgendamento.demonstracao)).toBeTruthy();
    expect(screen.getByText('Ter., 29/12, às 9h')).toBeTruthy();
    expect(buscar).not.toHaveBeenCalled();
    expect(abrirXhr).not.toHaveBeenCalled();
    expect(guardar).not.toHaveBeenCalled();
    expect(document.cookie).toBe('');

    await usuario.click(screen.getByRole('button', { name: textosDoAgendamento.novo }));
    expect(campo('Nome do pet').value).toBe('');
    expect(document.activeElement).toBe(campo('Nome do pet'));
    expect(total()).toBe('R$ 105,00');
  });
});
