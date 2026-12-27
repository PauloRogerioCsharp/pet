import { DesenhoDoCao } from './Cao';
import { DesenhoDoGato } from './Gato';

const TABUAS = Array.from({ length: 28 }, (_, i) => i * 48 + 2);

/** O gramado e a cerca passam da caixa do SVG para chegar à borda em telas largas. */
export function CenaDoQuintal({ descricao }: { descricao: string }) {
  return (
    <svg className="cena" viewBox="0 0 760 520" role="img" aria-label={descricao}>
      <circle cx="640" cy="92" r="46" fill="#ffc145" />
      <g fill="#fff" opacity=".9">
        <ellipse cx="150" cy="80" rx="62" ry="20" />
        <ellipse cx="184" cy="64" rx="38" ry="22" />
        <ellipse cx="470" cy="54" rx="50" ry="15" />
      </g>
      <path d="M0 330q200-70 400-22t360-26l500 20v220H0z" fill="#8cc79b" />

      <path d="M30 146q180 44 366 4 170-34 334 10" fill="none" stroke="#1b2a41" strokeWidth="3" />
      <rect x="22" y="130" width="11" height="270" fill="#7a5230" />
      <rect x="726" y="140" width="11" height="260" fill="#7a5230" />
      <path d="M96 162l86 9-7 104-84-8z" fill="#e4572e" />
      <path d="M95 240l82 8-1 12-82-8z" fill="#fff" />
      <path d="M216 174l74-3 3 78-74 3z" fill="#fff" />
      <path d="M217 192l74-3m-73 23l74-3m-73 23l74-3" stroke="#4aa3c7" strokeWidth="6" />
      <path d="M556 146l92 2-3 92-90-2z" fill="#ffc145" />

      <g fill="#f3d9a8" stroke="#c9a468" strokeWidth="2">
        {TABUAS.map((x) => (
          <path key={x} d={`M${x} 292l19-20 19 20v128h-38z`} />
        ))}
      </g>
      <g fill="#c9a468">
        <rect y="318" width="1340" height="11" />
        <rect y="384" width="1340" height="11" />
      </g>

      <path d="M-900 520q600-20 900-114 190-26 380-6t380-8l600 10v118z" fill="#3e8e5a" />
      <g stroke="#2f7147" strokeWidth="4" strokeLinecap="round">
        <path d="M40 470l-6-16m10 16l4-18M690 480l-6-16m10 16l4-18M330 496l-6-14m10 14l4-16" />
      </g>

      <g transform="translate(452 96) scale(.86)">
        <DesenhoDoGato />
      </g>
      <g transform="translate(196 206) scale(1.22)">
        <DesenhoDoCao />
      </g>
      <g transform="translate(560 326) scale(.72)">
        <DesenhoDoCao pelagem="claro" />
      </g>

      <path d="M66 432h108l-12 58H78z" fill="#4aa3c7" />
      <ellipse cx="120" cy="432" rx="56" ry="13" fill="#e8f7fd" />
      <g fill="#fff">
        <circle cx="92" cy="422" r="15" />
        <circle cx="118" cy="414" r="19" />
        <circle cx="146" cy="424" r="14" />
      </g>
      <g fill="none" stroke="#fff" strokeWidth="3">
        <circle cx="70" cy="384" r="9" />
        <circle cx="150" cy="372" r="12" />
        <circle cx="112" cy="352" r="6" />
      </g>
      <circle cx="500" cy="478" r="17" fill="#e4572e" />
      <path d="M485 472q15 10 31-2" fill="none" stroke="#fff" strokeWidth="4" />
    </svg>
  );
}
