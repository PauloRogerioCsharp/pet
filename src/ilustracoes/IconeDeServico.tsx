import type { ReactNode } from 'react';
import type { IconeDoServico } from '../dados/conteudo';

const TRACOS: Record<IconeDoServico, ReactNode> = {
  banho: (
    <>
      <path d="M6 25h36l-4 14H10z" />
      <path d="M12 25V11a5 5 0 0 1 10 0" />
      <circle cx="31" cy="15" r="4" />
      <circle cx="39" cy="9" r="2.5" />
    </>
  ),
  tosa: (
    <>
      <circle cx="12" cy="36" r="6" />
      <circle cx="36" cy="36" r="6" />
      <path d="M15 31L35 7M33 31L13 7" />
    </>
  ),
  consulta: (
    <>
      <path d="M10 6v12a10 10 0 0 0 20 0V6" />
      <path d="M20 28v5a8 8 0 0 0 16 0v-6" />
      <circle cx="36" cy="23" r="4" />
    </>
  ),
  vacina: (
    <>
      <path d="M30 6l12 12M36 12l-6 6M33 21L18 36l-9 3 3-9 15-15z" />
      <path d="M19 23l6 6" />
    </>
  ),
  creche: (
    <>
      <path d="M6 22L24 7l18 15" />
      <path d="M11 19v22h26V19" />
      <circle cx="24" cy="29" r="5" />
    </>
  ),
  leva: (
    <>
      <path d="M4 12h24v22H4zM28 20h9l7 7v7H28z" />
      <circle cx="13" cy="36" r="4" />
      <circle cx="35" cy="36" r="4" />
    </>
  ),
};

export function IconeDeServico({ icone }: { icone: IconeDoServico }) {
  return (
    <svg className="icone-servico" viewBox="0 0 48 48" aria-hidden="true">
      {TRACOS[icone]}
    </svg>
  );
}
