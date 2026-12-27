import type { ReactNode } from 'react';
import type { ArteDoProduto } from '../dominio/tipos';

const DESENHOS: Record<ArteDoProduto, (cor: string) => ReactNode> = {
  racao: (cor) => (
    <>
      <path d="M34 22h52l6 82H28z" fill={cor} />
      <path d="M34 22l6-10h40l6 10z" fill="#1b2a41" />
      <circle cx="60" cy="62" r="19" fill="#fff" />
      <path d="M50 62a5 5 0 1 1 6-5h8a5 5 0 1 1 6 5 5 5 0 1 1-6 5h-8a5 5 0 1 1-6-5z" fill={cor} />
    </>
  ),
  xampu: (cor) => (
    <>
      <rect x="38" y="38" width="44" height="68" rx="9" fill={cor} />
      <path d="M50 38V26h20v12z" fill="#1b2a41" />
      <path d="M56 26v-9h22" stroke="#1b2a41" strokeWidth="7" fill="none" />
      <rect x="38" y="58" width="44" height="26" fill="#fff" />
      <path d="M60 62c7 8 6 17 0 17s-7-9 0-17z" fill={cor} />
    </>
  ),
  coleira: (cor) => (
    <>
      <ellipse cx="60" cy="54" rx="38" ry="30" fill="none" stroke={cor} strokeWidth="13" />
      <rect x="50" y="76" width="20" height="17" rx="3" fill="#cfd6de" />
      <circle cx="60" cy="102" r="10" fill="#ffc145" />
    </>
  ),
  bola: (cor) => (
    <>
      <circle cx="60" cy="62" r="38" fill={cor} />
      <path d="M26 46q32 24 68 0M26 78q32-24 68 0" fill="none" stroke="#fff" strokeWidth="6" />
    </>
  ),
  arranhador: (cor) => (
    <>
      <rect x="24" y="96" width="72" height="12" rx="4" fill="#1b2a41" />
      <rect x="50" y="34" width="20" height="62" fill="#e3c48f" />
      <path d="M50 46h20M50 58h20M50 70h20M50 82h20" stroke="#b98f50" strokeWidth="3" />
      <rect x="30" y="20" width="60" height="15" rx="7" fill={cor} />
    </>
  ),
  areia: (cor) => (
    <>
      <path d="M24 60h72l-8 44H32z" fill={cor} />
      <path d="M28 60q32-26 64 0z" fill="#e9dcc0" />
      <path d="M84 54l18-32" stroke="#1b2a41" strokeWidth="7" strokeLinecap="round" />
    </>
  ),
  aquario: (cor) => (
    <>
      <path
        d="M34 24h52v6c16 10 18 30 14 46-4 20-14 28-40 28s-36-8-40-28c-4-16-2-36 14-46z"
        fill="#d4eef8"
        stroke="#4aa3c7"
        strokeWidth="4"
      />
      <path d="M44 66q14-14 28 0l12-9v18l-12-9q-14 14-28 0z" fill={cor} />
    </>
  ),
  cama: (cor) => (
    <>
      <ellipse cx="60" cy="76" rx="48" ry="27" fill={cor} />
      <ellipse cx="60" cy="68" rx="33" ry="16" fill="#fff4e3" />
      <path d="M50 68a4 4 0 1 1 5-4h10a4 4 0 1 1 0 8H55a4 4 0 1 1-5-4z" fill={cor} />
    </>
  ),
};

export function DesenhoDoProduto({ arte, cor }: { arte: ArteDoProduto; cor: string }) {
  return (
    <svg viewBox="0 0 120 120" aria-hidden="true">
      {DESENHOS[arte](cor)}
    </svg>
  );
}
