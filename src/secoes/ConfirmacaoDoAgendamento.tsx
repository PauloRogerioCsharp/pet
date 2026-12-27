import { useEffect, useRef } from 'react';
import { textosDoAgendamento as textos } from '../dados/conteudo';
import type { Resumo } from '../dominio/calculo';
import type { DadosDoAgendamento } from '../dominio/tipos';
import { ResumoDoAgendamento } from './ResumoDoAgendamento';

/** O retrato do que foi confirmado: mexer na loja depois não o altera. */
export interface Confirmado {
  dados: DadosDoAgendamento;
  resumo: Resumo;
}

interface Props {
  confirmado: Confirmado;
  aoRecomecar: () => void;
}

export function ConfirmacaoDoAgendamento({ confirmado, aoRecomecar }: Props) {
  const titulo = useRef<HTMLHeadingElement>(null);

  // O formulário saiu da tela: o foco vai para a confirmação, que é lida em seguida.
  useEffect(() => titulo.current?.focus(), []);

  return (
    <div className="quadro-resumo confirmacao">
      <h3 ref={titulo} tabIndex={-1}>
        {textos.confirmado}
      </h3>
      <p className="confirmacao-aviso">{textos.demonstracao}</p>
      <ResumoDoAgendamento {...confirmado} />
      <button type="button" className="botao" onClick={aoRecomecar}>
        {textos.novo}
      </button>
    </div>
  );
}
