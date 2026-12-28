import { comoChegar, loja } from '../dados/conteudo';
import { Mapa } from '../ilustracoes/Mapa';
import './ComoChegar.css';

export function ComoChegar() {
  return (
    <section id="visita" aria-labelledby="titulo-visita">
      <div className="largura visita">
        <div>
          <h2 id="titulo-visita">{comoChegar.titulo}</h2>
          <p>
            {loja.endereco}, {loja.bairro}.<br />
            {comoChegar.acesso}
          </p>
          <table id="horarios">
            <caption className="so-leitor">{comoChegar.tabela}</caption>
            <tbody>
              {comoChegar.horarios.map((linha) => (
                <tr key={linha.dias}>
                  <th scope="row">{linha.dias}</th>
                  <td>{linha.horario}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p>
            <b>{loja.telefone}</b>
            <br />
            {loja.email}
          </p>
        </div>
        <Mapa />
      </div>
    </section>
  );
}
