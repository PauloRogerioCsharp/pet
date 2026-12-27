import { especies, portes, textosDoAgendamento as textos } from '../dados/conteudo';
import { formatarQuando } from '../dominio/calendario';
import type { Resumo } from '../dominio/calculo';
import { formatarPreco } from '../dominio/formato';
import type { DadosDoAgendamento } from '../dominio/tipos';

/** "Paçoca, cão médio"; gato não leva porte, porque o preço não muda. */
function descreverPet({ pet, especie, porte }: DadosDoAgendamento): string {
  const nomeDaEspecie = especies.find((e) => e.id === especie)?.nome ?? '';
  const nomeDoPorte = portes.find((p) => p.id === porte)?.nome.toLowerCase() ?? '';
  const animal = especie === 'gato' ? nomeDaEspecie : `${nomeDaEspecie} ${nomeDoPorte}`;
  const nome = pet.trim();
  return nome ? `${nome}, ${animal.toLowerCase()}` : animal;
}

export function ResumoDoAgendamento({ dados, resumo }: { dados: DadosDoAgendamento; resumo: Resumo }) {
  return (
    <dl className="resumo">
      <div>
        <dt>{textos.resumoPet}</dt>
        <dd>{descreverPet(dados)}</dd>
      </div>
      <div>
        <dt>{textos.resumoQuando}</dt>
        <dd>{formatarQuando(dados.dia, dados.horario)}</dd>
      </div>
      {resumo.itens.map((item) => (
        <div key={item.rotulo}>
          <dt>{item.rotulo}</dt>
          <dd className="valor">{formatarPreco(item.valor)}</dd>
        </div>
      ))}
      <div className="resumo-total">
        <dt>{resumo.aPartirDe ? textos.totalAPartirDe : textos.total}</dt>
        <dd className="valor">{formatarPreco(resumo.total)}</dd>
      </div>
    </dl>
  );
}
