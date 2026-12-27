# pet

Landing page de um pet shop, em React. É uma demonstração: a loja, os preços, os produtos e os contatos são fictícios, e o agendamento acontece só no navegador, sem enviar nem guardar dados.

## Rodar

Precisa do Node 22.12 ou 24.

```
npm ci
npm run dev
```

| Comando | O que faz |
| --- | --- |
| `npm run dev` | Servidor de desenvolvimento |
| `npm run build` | Confere os tipos e gera `dist/`, que abre em qualquer servidor estático |
| `npm run preview` | Serve o `dist/` gerado |
| `npm run lint` | ESLint, sem tolerar avisos |
| `npm test` | Testes do cálculo, do filtro, da agenda, da validação e da página |

## Onde fica cada coisa

| Pasta | Conteúdo |
| --- | --- |
| `src/dados/conteudo.ts` | Todos os textos, preços, produtos e horários |
| `src/dominio/` | As regras, sem React: soma, filtro, agenda e validação |
| `src/secoes/` | Um componente por seção da página, com o CSS ao lado |
| `src/ilustracoes/` | Os desenhos em SVG |
| `src/base.css` | Cores, tipografia e o que mais de uma seção usa |
| `src/testes/` | Os testes |

## Regras do agendamento

- Os preços ficam em centavos. Gatos seguem a coluna Pequeno.
- Só aparecem dias a partir de hoje, sem domingos nem feriados nacionais, e com ao menos um horário livre.
- O serviço precisa terminar dentro do expediente. Horário ocupado ou que já passou aparece riscado.
- Os horários ocupados são fictícios e se repetem por dia da semana (`horariosOcupados`).
- Ao confirmar, tudo é conferido de novo com a hora daquele momento.
