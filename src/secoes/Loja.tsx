import { filtrosDaLoja, produtos, textosDaLoja } from '../dados/conteudo';
import { formatarPreco } from '../dominio/formato';
import { filtrarProdutos } from '../dominio/loja';
import type { FiltroDaLoja, Produto } from '../dominio/tipos';
import { DesenhoDoProduto } from '../ilustracoes/DesenhoDoProduto';
import './Loja.css';

const nomesDosAnimais = (produto: Produto) =>
  filtrosDaLoja
    .filter((f) => f.id !== 'todos' && produto.animais.includes(f.id))
    .map((f, i) => (i === 0 ? f.nome : f.nome.toLowerCase()))
    .join(' e ');

interface Props {
  filtro: FiltroDaLoja;
  aoFiltrar: (filtro: FiltroDaLoja) => void;
  reservados: readonly string[];
  aoAlternarReserva: (id: string) => void;
}

export function Loja({ filtro, aoFiltrar, reservados, aoAlternarReserva }: Props) {
  const visiveis = filtrarProdutos(produtos, filtro);
  return (
    <section id="loja" aria-labelledby="titulo-loja">
      <div className="largura">
        <div className="cabecalho">
          <h2 id="titulo-loja">{textosDaLoja.titulo}</h2>
          <div className="filtros" role="group" aria-label={textosDaLoja.grupo}>
            {filtrosDaLoja.map((f) => (
              <button
                key={f.id}
                type="button"
                aria-pressed={f.id === filtro}
                onClick={() => aoFiltrar(f.id)}
              >
                {f.nome}
              </button>
            ))}
          </div>
        </div>
        <p className="so-leitor" role="status">
          {visiveis.length} {visiveis.length === 1 ? 'produto' : 'produtos'}
        </p>
        <div className="produtos">
          {visiveis.map((produto) => {
            const reservado = reservados.includes(produto.id);
            return (
              <article key={produto.id}>
                <div className="produto-arte">
                  <DesenhoDoProduto arte={produto.arte} cor={produto.cor} />
                </div>
                <div className="produto-dados">
                  <small>{nomesDosAnimais(produto)}</small>
                  <h3>{produto.nome}</h3>
                  <small>{produto.medida}</small>
                  <div className="produto-preco">{formatarPreco(produto.preco)}</div>
                  <button
                    type="button"
                    className={reservado ? 'reservar reservado' : 'reservar'}
                    title={reservado ? textosDaLoja.desfazer : undefined}
                    onClick={() => aoAlternarReserva(produto.id)}
                  >
                    {reservado && <span aria-hidden="true">✓ </span>}
                    {reservado ? textosDaLoja.reservado : textosDaLoja.reservar}{' '}
                    <span className="so-leitor">
                      {reservado ? `${produto.nome}. ${textosDaLoja.desfazer}` : produto.nome}
                    </span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
