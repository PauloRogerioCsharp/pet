import { comoChegar } from '../dados/conteudo';
import { DesenhoDoCao } from './Cao';

export function Mapa() {
  return (
    <svg className="mapa" viewBox="0 0 700 380" role="img" aria-label={comoChegar.mapa}>
      <rect width="700" height="380" fill="#dbe8df" />
      <path d="M430 0h270v150H430z" fill="#a9d3b4" />
      <path d="M0 300q180-50 340 10t360-20v90H0z" fill="#b6def0" />
      <g stroke="#fff" strokeWidth="26" fill="none">
        <path d="M0 180h700M190 0v300M410 0v320M0 70h410" />
      </g>
      <g fill="#c6d5cb">
        <rect x="30" y="98" width="130" height="54" rx="6" />
        <rect x="220" y="98" width="160" height="54" rx="6" />
        <rect x="220" y="208" width="70" height="60" rx="6" />
        <rect x="30" y="208" width="130" height="50" rx="6" />
        <rect x="450" y="208" width="190" height="50" rx="6" />
      </g>
      <g fill="#3e8e5a">
        <circle cx="490" cy="50" r="19" />
        <circle cx="560" cy="90" r="24" />
        <circle cx="640" cy="44" r="21" />
      </g>
      <g fontSize="16" fill="#1b2a41">
        <text x="526" y="186">{comoChegar.rua}</text>
        <text x="556" y="136">{comoChegar.praca}</text>
      </g>
      <path d="M340 236c-34-40-42-56-42-76a42 42 0 0 1 84 0c0 20-8 36-42 76z" fill="#d6451d" />
      <circle cx="340" cy="158" r="25" fill="#fff" />
      <g transform="translate(323 138) scale(.17)">
        <DesenhoDoCao />
      </g>
    </svg>
  );
}
