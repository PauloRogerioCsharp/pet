import { portes, servicosPorPorte, textosDosPrecos } from '../dados/conteudo';
import { formatarPrecoCurto } from '../dominio/formato';
import type { Porte } from '../dominio/tipos';
import { Cao, type Pelagem } from '../ilustracoes/Cao';
import './Precos.css';

const PELAGEM_DO_PORTE: Record<Porte, Pelagem> = {
  pequeno: 'claro',
  medio: 'caramelo',
  grande: 'escuro',
};

interface Props {
  porte: Porte;
  aoEscolherPorte: (porte: Porte) => void;
}

export function Precos({ porte, aoEscolherPorte }: Props) {
  const destaque = (id: Porte) => (id === porte ? 'destacada' : undefined);
  return (
    <section id="precos" className="precos" aria-labelledby="titulo-precos">
      <div className="largura">
        <div>
          <h2 id="titulo-precos">{textosDosPrecos.titulo}</h2>
          <p>{textosDosPrecos.texto}</p>
          <fieldset className="portes">
            <legend className="so-leitor">{textosDosPrecos.grupo}</legend>
            {portes.map((p) => (
              <label key={p.id} className={`porte-${p.id}`} title={`${p.nome}, ${p.faixa}`}>
                <input
                  type="radio"
                  className="so-leitor"
                  name="porte-destacado"
                  value={p.id}
                  checked={p.id === porte}
                  onChange={() => aoEscolherPorte(p.id)}
                />
                <Cao pelagem={PELAGEM_DO_PORTE[p.id]} />
                <span className="so-leitor">
                  {p.nome}, {p.faixa}
                </span>
              </label>
            ))}
          </fieldset>
        </div>
        <div>
          <table>
            <caption className="so-leitor">{textosDosPrecos.tabela}</caption>
            <thead>
              <tr>
                <th scope="col">{textosDosPrecos.servico}</th>
                {portes.map((p) => (
                  <th key={p.id} scope="col" className={destaque(p.id)}>
                    {p.nome}
                    <small>{p.faixa}</small>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {servicosPorPorte.map((servico) => (
                <tr key={servico.id}>
                  <th scope="row">{servico.nome}</th>
                  {portes.map((p) => (
                    <td key={p.id} className={destaque(p.id)}>
                      {formatarPrecoCurto(servico.preco[p.id])}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
          <p className="precos-nota">{textosDosPrecos.nota}</p>
        </div>
      </div>
    </section>
  );
}
