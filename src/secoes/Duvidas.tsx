import { duvidas } from '../dados/conteudo';
import './Duvidas.css';

export function Duvidas() {
  return (
    <section id="duvidas" className="duvidas" aria-labelledby="titulo-duvidas">
      <div className="largura">
        <h2 id="titulo-duvidas">{duvidas.titulo}</h2>
        <div>
          {duvidas.itens.map((item, i) => (
            <details key={item.pergunta} open={i === 0}>
              <summary>{item.pergunta}</summary>
              <p>{item.resposta}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
