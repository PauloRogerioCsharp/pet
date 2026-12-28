const PELO = '#5b6b80';
const CLARO = '#dfe6ee';

/** O desenho do gato, para compor dentro de outro SVG. */
export function DesenhoDoGato() {
  return (
    <>
      <path d="M140 200c40 6 42-34 22-48" fill="none" stroke={PELO} strokeWidth="12" strokeLinecap="round" />
      <path d="M60 222c-4-56 12-92 40-92s44 36 40 92z" fill={PELO} />
      <path d="M84 222c-4-36 4-62 16-62s20 26 16 62z" fill={CLARO} />
      <path d="M54 40l8-34 28 20h20l28-20 8 34c10 50-14 88-46 88S44 90 54 40z" fill={PELO} />
      <path d="M66 18l3 18 13-9zM134 18l-3 18-13-9z" fill="#f2a6a6" />
      <ellipse cx="80" cy="66" rx="9" ry="10" fill="#ffe08a" />
      <ellipse cx="120" cy="66" rx="9" ry="10" fill="#ffe08a" />
      <ellipse cx="80" cy="66" rx="3" ry="8" fill="#1b2a41" />
      <ellipse cx="120" cy="66" rx="3" ry="8" fill="#1b2a41" />
      <path d="M95 84h10l-5 6z" fill="#f2a6a6" />
      <path
        d="M100 90q-6 8-12 3m12-3q6 8 12 3M70 86l-30-5m30 11l-28 4m88-10l30-5m-30 11l28 4"
        fill="none"
        stroke="#1b2a41"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path d="M68 122q32 16 64 0v10q-32 16-64 0z" fill="#3e8e5a" />
    </>
  );
}
