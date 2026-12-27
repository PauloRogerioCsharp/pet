import { loja } from '../dados/conteudo';
import { Cao } from './Cao';

export function Marca() {
  return (
    <div className="marca">
      <Cao />
      {loja.nome}
    </div>
  );
}
