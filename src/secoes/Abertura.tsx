import { abertura } from '../dados/conteudo';
import { CenaDoQuintal } from '../ilustracoes/CenaDoQuintal';
import './Abertura.css';

export function Abertura() {
  return (
    <div className="abertura">
      <div className="largura">
        <div className="abertura-texto">
          <h1>{abertura.titulo}</h1>
          <p>{abertura.texto}</p>
          <div className="acoes">
            <a className="botao" href="#agendar">
              {abertura.agendar}
            </a>
            <a className="botao vazado" href="#precos">
              {abertura.precos}
            </a>
          </div>
          <ul className="fatos">
            {abertura.fatos.map((fato) => (
              <li key={fato.titulo}>
                <b>{fato.titulo}</b>
                {fato.texto}
              </li>
            ))}
          </ul>
        </div>
        <CenaDoQuintal descricao={abertura.ilustracao} />
      </div>
    </div>
  );
}
