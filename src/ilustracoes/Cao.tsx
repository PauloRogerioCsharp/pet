interface Cores {
  pelo: string;
  escuro: string;
  coleira: string;
}

const PELAGENS = {
  caramelo: { pelo: '#c98a4b', escuro: '#9a6230', coleira: '#e4572e' },
  claro: { pelo: '#f1ead9', escuro: '#b9a98a', coleira: '#4aa3c7' },
  escuro: { pelo: '#5f5148', escuro: '#3d332d', coleira: '#3e8e5a' },
} satisfies Record<string, Cores>;

export type Pelagem = keyof typeof PELAGENS;

/** O desenho do cão, para compor dentro de outro SVG. */
export function DesenhoDoCao({ pelagem = 'caramelo' }: { pelagem?: Pelagem }) {
  const { pelo, escuro, coleira } = PELAGENS[pelagem];
  return (
    <>
      <path d="M150 190c34 4 44-22 36-44" fill="none" stroke={pelo} strokeWidth="15" strokeLinecap="round" />
      <path d="M58 226c-8-60 8-104 42-104s50 44 42 104z" fill={pelo} />
      <path d="M82 226c-6-40 2-74 18-74s24 34 18 74z" fill="#fff4e3" />
      <rect x="62" y="196" width="26" height="36" rx="13" fill={pelo} />
      <rect x="112" y="196" width="26" height="36" rx="13" fill={pelo} />
      <path d="M66 118q34 20 68 0v12q-34 20-68 0z" fill={coleira} />
      <circle cx="100" cy="141" r="8" fill="#ffc145" />
      <path d="M52 66c0-34 20-50 48-50s48 16 48 50c0 38-20 60-48 60S52 104 52 66z" fill={pelo} />
      <path d="M60 34C36 30 26 60 32 92c3 14 20 12 24-2 4-18 2-36 14-48z" fill={escuro} />
      <path d="M140 34c24-4 34 26 28 58-3 14-20 12-24-2-4-18-2-36-14-48z" fill={escuro} />
      <ellipse cx="100" cy="92" rx="27" ry="23" fill="#fff4e3" />
      <circle cx="80" cy="66" r="6" fill="#1b2a41" />
      <circle cx="120" cy="66" r="6" fill="#1b2a41" />
      <circle cx="82" cy="64" r="2" fill="#fff" />
      <circle cx="122" cy="64" r="2" fill="#fff" />
      <path d="M88 80q12-7 24 0-3 11-12 11t-12-11z" fill="#1b2a41" />
      <path d="M100 91v7m-12 0q6 7 12 0 6 7 12 0" fill="none" stroke="#1b2a41" strokeWidth="3" strokeLinecap="round" />
      <path d="M94 103h12v7a6 6 0 0 1-12 0z" fill="#f07f7f" />
    </>
  );
}

/** O cão sozinho. É decorativo: o texto ao lado diz o que importa. */
export function Cao({ pelagem }: { pelagem?: Pelagem }) {
  return (
    <svg viewBox="20 0 180 236" aria-hidden="true">
      <DesenhoDoCao pelagem={pelagem} />
    </svg>
  );
}
