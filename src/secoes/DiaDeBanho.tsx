import { diaDeBanho } from '../dados/conteudo';
import './DiaDeBanho.css';

export function DiaDeBanho() {
  return (
    <section className="dia-de-banho" aria-labelledby="titulo-dia-de-banho">
      <div className="largura">
        <div className="cabecalho">
          <h2 id="titulo-dia-de-banho">{diaDeBanho.titulo}</h2>
          <p>{diaDeBanho.texto}</p>
        </div>
        <ol>
          {diaDeBanho.passos.map((passo) => (
            <li key={passo.iso}>
              <time dateTime={passo.iso}>{passo.hora}</time>
              <h3>{passo.titulo}</h3>
              <p>{passo.texto}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
