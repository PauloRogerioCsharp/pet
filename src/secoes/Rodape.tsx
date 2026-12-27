import { avisoDeDemonstracao, loja, rodape } from '../dados/conteudo';
import type { FiltroDaLoja } from '../dominio/tipos';
import { Marca } from '../ilustracoes/Marca';
import './Rodape.css';

export function Rodape({ aoFiltrarLoja }: { aoFiltrarLoja: (filtro: FiltroDaLoja) => void }) {
  return (
    <footer className="rodape">
      <div className="largura">
        <div className="rodape-marca">
          <Marca />
          <p>{loja.resumo}</p>
        </div>
        {rodape.map((coluna) => (
          <nav key={coluna.titulo} aria-label={coluna.titulo}>
            <b>{coluna.titulo}</b>
            {coluna.links.map(({ texto, destino, filtro }) => (
              <a key={texto} href={destino} onClick={filtro && (() => aoFiltrarLoja(filtro))}>
                {texto}
              </a>
            ))}
          </nav>
        ))}
        <p className="rodape-demo">{avisoDeDemonstracao}</p>
      </div>
    </footer>
  );
}
