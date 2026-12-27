import { type FormEvent, type ReactNode, useEffect, useRef, useState } from 'react';
import {
  especies,
  portes,
  servicosAgendaveis,
  textosDoAgendamento as textos,
} from '../dados/conteudo';
import { diasDisponiveis, formatarDia, horariosDe } from '../dominio/calendario';
import { porteCobrado, resumir, servicoPorId } from '../dominio/calculo';
import { formatarHora, formatarTelefone } from '../dominio/formato';
import type { DadosDoAgendamento, Especie, Porte } from '../dominio/tipos';
import { CAMPOS_VALIDADOS, type CampoValidado, validar } from '../dominio/validacao';
import type { Confirmado } from './ConfirmacaoDoAgendamento';
import { ResumoDoAgendamento } from './ResumoDoAgendamento';

const SERVICO_INICIAL = 'banho-tosa-higienica';

type DadosDigitados = Omit<DadosDoAgendamento, 'porte'>;

const DADOS_INICIAIS: DadosDigitados = {
  pet: '',
  tutor: '',
  especie: 'cao',
  servico: SERVICO_INICIAL,
  telefone: '',
  dia: '',
  horario: null,
  levaETraz: false,
};

const idDoErro = (campo: CampoValidado) => `erro-${campo}`;

const idDoCampo = (nome: keyof DadosDoAgendamento) => `campo-${nome}`;

interface PropsDoCampo {
  nome: keyof DadosDoAgendamento;
  rotulo: string;
  className?: string;
  /** Erro ou dica: fica fora do rótulo, para não entrar no nome do campo. */
  nota?: ReactNode;
  children: ReactNode;
}

function Campo({ nome, rotulo, className, nota, children }: PropsDoCampo) {
  return (
    <div className={className ? `campo ${className}` : 'campo'}>
      <label htmlFor={idDoCampo(nome)}>{rotulo}</label>
      {children}
      {nota}
    </div>
  );
}

interface Props {
  porte: Porte;
  aoEscolherPorte: (porte: Porte) => void;
  reservados: readonly string[];
  relogio: () => Date;
  focarAoAbrir: boolean;
  aoConfirmar: (confirmado: Confirmado) => void;
}

export function FormularioDoAgendamento(props: Props) {
  const { porte, aoEscolherPorte, reservados, relogio, focarAoAbrir, aoConfirmar } = props;
  const [digitados, setDigitados] = useState(DADOS_INICIAIS);
  const [agora, setAgora] = useState(relogio);
  const [tentou, setTentou] = useState(false);
  const formulario = useRef<HTMLFormElement>(null);
  const primeiroCampo = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (focarAoAbrir) primeiroCampo.current?.focus();
  }, [focarAoAbrir]);

  /** O que vale de fato: a escolha que deixou de ser possível cai, em vez de seguir escondida. */
  const conferir = (momento: Date) => {
    const servico = servicoPorId(digitados.servico);
    const dias = servico ? diasDisponiveis(servico, momento) : [];
    const mantemDia = dias.includes(digitados.dia);
    const dia = mantemDia ? digitados.dia : (dias[0] ?? '');
    const horarios = servico ? horariosDe(dia, servico, momento) : [];
    const mantemHorario =
      mantemDia && horarios.some((h) => h.disponivel && h.minutos === digitados.horario);
    const dados: DadosDoAgendamento = {
      ...digitados,
      porte,
      dia,
      horario: mantemHorario ? digitados.horario : null,
    };
    return { dias, horarios, dados };
  };

  const { dias, horarios, dados } = conferir(agora);
  const resumo = resumir({ ...dados, reservados });
  const erros = tentou ? validar(dados, agora) : {};

  const mudar = (mudanca: Partial<DadosDigitados>) => setDigitados({ ...digitados, ...mudanca });

  const descricao = (campo: CampoValidado) => ({
    'aria-invalid': campo in erros,
    'aria-describedby': campo in erros ? idDoErro(campo) : undefined,
  });
  const erro = (campo: CampoValidado) =>
    erros[campo] && (
      <span className="erro" id={idDoErro(campo)}>
        {erros[campo]}
      </span>
    );

  const aoEnviar = (evento: FormEvent) => {
    evento.preventDefault();
    // A página pode ter ficado aberta: confere de novo com a hora do envio.
    const momento = relogio();
    const conferidos = conferir(momento).dados;
    const pendencias = validar(conferidos, momento);
    const primeiro = CAMPOS_VALIDADOS.find((campo) => campo in pendencias);
    setAgora(momento);
    setTentou(true);
    if (primeiro) {
      formulario.current?.querySelector<HTMLElement>(`[name="${primeiro}"]:enabled`)?.focus();
      return;
    }
    aoConfirmar({ dados: conferidos, resumo: resumir({ ...conferidos, reservados }) });
  };

  const gato = dados.especie === 'gato';

  return (
    <form ref={formulario} className="agendamento" noValidate onSubmit={aoEnviar}>
      <div className="quadro-campos">
        <Campo nome="pet" rotulo={textos.rotulos.pet} nota={erro('pet')}>
          <input
            ref={primeiroCampo}
            id={idDoCampo('pet')}
            name="pet"
            autoComplete="off"
            maxLength={40}
            required
            placeholder={textos.exemplos.pet}
            value={digitados.pet}
            onChange={(e) => mudar({ pet: e.target.value })}
            {...descricao('pet')}
          />
        </Campo>
        <Campo nome="tutor" rotulo={textos.rotulos.tutor} nota={erro('tutor')}>
          <input
            id={idDoCampo('tutor')}
            name="tutor"
            autoComplete="name"
            maxLength={60}
            required
            placeholder={textos.exemplos.tutor}
            value={digitados.tutor}
            onChange={(e) => mudar({ tutor: e.target.value })}
            {...descricao('tutor')}
          />
        </Campo>
        <Campo nome="especie" rotulo={textos.rotulos.especie} className="meio">
          <span className="selecao">
            <select
              id={idDoCampo('especie')}
              name="especie"
              value={digitados.especie}
              onChange={(e) => mudar({ especie: e.target.value as Especie })}
            >
              {especies.map((e) => (
                <option key={e.id} value={e.id}>
                  {e.nome}
                </option>
              ))}
            </select>
          </span>
        </Campo>
        <Campo
          nome="porte"
          rotulo={textos.rotulos.porte}
          className="meio"
          nota={
            gato && (
              <span className="dica" id="porte-do-gato">
                {textos.porteDoGato}
              </span>
            )
          }
        >
          <span className="selecao">
            <select
              id={idDoCampo('porte')}
              name="porte"
              value={porteCobrado(dados.especie, porte)}
              disabled={gato}
              aria-describedby={gato ? 'porte-do-gato' : undefined}
              onChange={(e) => aoEscolherPorte(e.target.value as Porte)}
            >
              {portes.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.nome}
                </option>
              ))}
            </select>
          </span>
        </Campo>
        <Campo nome="servico" rotulo={textos.rotulos.servico} nota={erro('servico')}>
          <span className="selecao">
            <select
              id={idDoCampo('servico')}
              name="servico"
              value={digitados.servico}
              onChange={(e) => mudar({ servico: e.target.value })}
              {...descricao('servico')}
            >
              {servicosAgendaveis.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.nome}
                </option>
              ))}
            </select>
          </span>
        </Campo>
        <Campo nome="telefone" rotulo={textos.rotulos.telefone} nota={erro('telefone')}>
          <input
            id={idDoCampo('telefone')}
            name="telefone"
            type="tel"
            autoComplete="tel-national"
            maxLength={20}
            required
            placeholder={textos.exemplos.telefone}
            value={digitados.telefone}
            onChange={(e) => mudar({ telefone: e.target.value })}
            onBlur={() => mudar({ telefone: formatarTelefone(digitados.telefone) })}
            {...descricao('telefone')}
          />
        </Campo>
        <Campo nome="dia" rotulo={textos.rotulos.dia} nota={erro('dia')}>
          <span className="selecao">
            <select
              id={idDoCampo('dia')}
              name="dia"
              value={dados.dia}
              onChange={(e) => mudar({ dia: e.target.value })}
              {...descricao('dia')}
            >
              {dias.map((dia) => (
                <option key={dia} value={dia}>
                  {formatarDia(dia)}
                </option>
              ))}
            </select>
          </span>
        </Campo>
        <fieldset className="linha-inteira" aria-describedby={erros.horario && idDoErro('horario')}>
          <legend>{textos.rotulos.horario}</legend>
          <div className="horarios">
            {horarios.map(({ minutos, disponivel }) => (
              <label key={minutos}>
                <input
                  type="radio"
                  className="so-leitor"
                  name="horario"
                  value={minutos}
                  required
                  disabled={!disponivel}
                  checked={dados.horario === minutos}
                  onChange={() => mudar({ dia: dados.dia, horario: minutos })}
                />
                <span>{formatarHora(minutos)}</span>
              </label>
            ))}
          </div>
          {erro('horario')}
        </fieldset>
        <label className="linha-inteira marcar">
          <input
            type="checkbox"
            name="levaETraz"
            checked={digitados.levaETraz}
            onChange={(e) => mudar({ levaETraz: e.target.checked })}
          />
          {textos.rotulos.levaETraz}
        </label>
      </div>
      <aside className="quadro-resumo" aria-labelledby="titulo-resumo">
        <h3 id="titulo-resumo">{textos.resumo}</h3>
        <ResumoDoAgendamento dados={dados} resumo={resumo} />
        <button type="submit" className="botao">
          {textos.confirmar}
        </button>
        <p>{textos.pagamento}</p>
      </aside>
    </form>
  );
}
