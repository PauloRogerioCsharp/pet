import { useState } from 'react';
import { textosDoAgendamento as textos } from '../dados/conteudo';
import type { Porte } from '../dominio/tipos';
import './Agendamento.css';
import { type Confirmado, ConfirmacaoDoAgendamento } from './ConfirmacaoDoAgendamento';
import { FormularioDoAgendamento } from './FormularioDoAgendamento';

interface Props {
  porte: Porte;
  aoEscolherPorte: (porte: Porte) => void;
  reservados: readonly string[];
  aoLimparReservas: () => void;
  relogio: () => Date;
}

/** Tudo acontece no navegador: nada é enviado nem guardado. */
export function Agendamento({ aoLimparReservas, ...formulario }: Props) {
  const [confirmado, setConfirmado] = useState<Confirmado | null>(null);
  const [recomecou, setRecomecou] = useState(false);

  const recomecar = () => {
    aoLimparReservas();
    setConfirmado(null);
    setRecomecou(true);
  };

  return (
    <section id="agendar" aria-labelledby="titulo-agendar">
      <div className="largura">
        <div className="cabecalho">
          <h2 id="titulo-agendar">{textos.titulo}</h2>
          {!confirmado && <p>{textos.texto}</p>}
        </div>
        {confirmado ? (
          <ConfirmacaoDoAgendamento confirmado={confirmado} aoRecomecar={recomecar} />
        ) : (
          <FormularioDoAgendamento
            {...formulario}
            focarAoAbrir={recomecou}
            aoConfirmar={setConfirmado}
          />
        )}
      </div>
    </section>
  );
}
