import { servicos } from '../dados/conteudo';
import { IconeDeServico } from '../ilustracoes/IconeDeServico';
import './Servicos.css';

export function Servicos() {
  return (
    <section id="servicos" aria-labelledby="titulo-servicos">
      <div className="largura">
        <div className="cabecalho">
          <h2 id="titulo-servicos">{servicos.titulo}</h2>
          <p>{servicos.texto}</p>
        </div>
        <div className="servicos">
          {servicos.itens.map((servico) => (
            <article key={servico.nome}>
              <IconeDeServico icone={servico.icone} />
              <div>
                <h3>{servico.nome}</h3>
                <p>{servico.texto}</p>
                <small>
                  <span>{servico.tempo}</span>
                  <b>{servico.preco}</b>
                </small>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
