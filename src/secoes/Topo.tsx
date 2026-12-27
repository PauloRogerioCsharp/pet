import { type KeyboardEvent, useRef, useState } from 'react';
import { avisoDeHorario, loja, menu, textosDoTopo } from '../dados/conteudo';
import { Marca } from '../ilustracoes/Marca';
import './Topo.css';

export function Topo() {
  const [aberto, setAberto] = useState(false);
  const botao = useRef<HTMLButtonElement>(null);
  const fechar = () => setAberto(false);

  const aoTeclar = (evento: KeyboardEvent) => {
    if (evento.key !== 'Escape' || !aberto) return;
    fechar();
    botao.current?.focus();
  };

  return (
    <>
      <a className="pular" href="#conteudo">
        {textosDoTopo.pular}
      </a>
      <header>
        <div className="aviso">
          <div className="largura">
            <span>{avisoDeHorario}</span>
            <span className="aviso-contato">
              {loja.endereco} &nbsp;·&nbsp; {loja.telefone}
            </span>
          </div>
        </div>
        <div className="topo" onKeyDown={aoTeclar}>
          <div className="largura">
            <Marca />
            <button
              ref={botao}
              type="button"
              className="topo-menu"
              aria-expanded={aberto}
              aria-controls="menu-principal"
              onClick={() => setAberto(!aberto)}
            >
              {textosDoTopo.menu}
            </button>
            <nav
              id="menu-principal"
              className={aberto ? 'aberto' : undefined}
              aria-label={textosDoTopo.navegacao}
            >
              {menu.map((item) => (
                <a key={item.destino} href={item.destino} onClick={fechar}>
                  {item.texto}
                </a>
              ))}
              <a className="botao" href="#agendar" onClick={fechar}>
                {textosDoTopo.agendar}
              </a>
            </nav>
          </div>
        </div>
      </header>
    </>
  );
}
