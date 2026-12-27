import { useState } from 'react';
import { alternarReserva } from './dominio/loja';
import type { FiltroDaLoja, Porte } from './dominio/tipos';
import { Abertura } from './secoes/Abertura';
import { Agendamento } from './secoes/Agendamento';
import { ComoChegar } from './secoes/ComoChegar';
import { DiaDeBanho } from './secoes/DiaDeBanho';
import { Duvidas } from './secoes/Duvidas';
import { Loja } from './secoes/Loja';
import { Precos } from './secoes/Precos';
import { Rodape } from './secoes/Rodape';
import { Servicos } from './secoes/Servicos';
import { Topo } from './secoes/Topo';

const horaDoNavegador = () => new Date();

/** Guarda só o que mais de uma seção usa: o porte, o filtro da loja e os reservados. */
export function App({ relogio = horaDoNavegador }: { relogio?: () => Date }) {
  const [porte, setPorte] = useState<Porte>('medio');
  const [filtro, setFiltro] = useState<FiltroDaLoja>('todos');
  const [reservados, setReservados] = useState<string[]>([]);

  return (
    <>
      <Topo />
      <main id="conteudo" tabIndex={-1}>
        <Abertura />
        <Servicos />
        <Precos porte={porte} aoEscolherPorte={setPorte} />
        <Loja
          filtro={filtro}
          aoFiltrar={setFiltro}
          reservados={reservados}
          aoAlternarReserva={(id) => setReservados((atuais) => alternarReserva(atuais, id))}
        />
        <DiaDeBanho />
        <Agendamento
          porte={porte}
          aoEscolherPorte={setPorte}
          reservados={reservados}
          aoLimparReservas={() => setReservados([])}
          relogio={relogio}
        />
        <Duvidas />
        <ComoChegar />
      </main>
      <Rodape aoFiltrarLoja={setFiltro} />
    </>
  );
}
