import { type Rand, type Scene, between } from "./shared";

/** Ruộng bậc thang trong nắng sớm */
function Terraces(rand: Rand) {
  const layers = ["#5f9a72", "#478464", "#316d57", "#20564a", "#143f3a"];
  const shift = between(rand, -50, 50);
  return (
    <>
      <circle cx={740 + shift} cy="300" r="88" fill="#fbe3a0" />
      <path d="M0 430Q200 300 420 400T820 350T1200 410V800H0Z" fill="#86b48a" />
      {layers.map((fill, i) => {
        const y = 450 + i * 70;
        return (
          <g key={fill}>
            <path d={`M0 ${y + 30}Q${260 + shift} ${y - 60} ${560 + shift} ${y + 20}T1200 ${y - 20}V800H0Z`} fill={fill} />
            <path
              d={`M0 ${y + 52}Q${260 + shift} ${y - 38} ${560 + shift} ${y + 42}T1200 ${y + 2}`}
              fill="none"
              stroke="#e9e3a8"
              strokeWidth="3"
              opacity="0.45"
            />
          </g>
        );
      })}
      <g fill="#123731">
        <path d="M812 446l46-34 46 34Z" />
        <rect x="824" y="446" width="68" height="34" />
      </g>
      <rect x="850" y="454" width="16" height="16" fill="#fbd277" />
    </>
  );
}

/** Lối nhỏ xuyên rặng tre */
function BambooPath(rand: Rand) {
  const stalks = [40, 130, 230, 330, 420, 500, 905, 985, 1070, 1160];
  return (
    <>
      <circle cx="705" cy="330" r="150" fill="#fdf0bd" />
      <path d="M0 560Q300 480 700 520T1200 500V800H0Z" fill="#7fae78" />
      <path d="M680 520Q640 620 430 800H1010Q790 640 730 520Z" fill="#efdca0" />
      <path d="M0 660Q240 600 520 690L430 800H0ZM1200 640Q960 600 860 670L1010 800H1200Z" fill="#4c8a63" />
      {stalks.map((x, i) => {
        const w = 20 + (i % 3) * 6;
        return (
          <g key={x}>
            <rect x={x} y="-10" width={w} height="820" fill={i % 2 ? "#2f7457" : "#3f8a62"} />
            {[0, 1, 2, 3, 4].map((n) => (
              <rect key={n} x={x - 3} y={60 + n * 160 + (i % 4) * 30} width={w + 6} height="8" rx="4" fill="#1f5744" />
            ))}
          </g>
        );
      })}
      <g fill="#2a6b50">
        {Array.from({ length: 26 }, (_, i) => {
          const left = i % 2 === 0;
          const x = left ? between(rand, 20, 560) : between(rand, 880, 1180);
          return <path key={i} d={`M${x} ${between(rand, 20, 300)}q${left ? 50 : -50} 4 ${left ? 84 : -84} 46q${left ? -58 : 58}-2 ${left ? -84 : 84}-46Z`} />;
        })}
      </g>
    </>
  );
}

/** Chiếc võng giữa hai hàng dừa ven biển */
function PalmHammock(rand: Rand) {
  const palm = (x: number, y: number, flip: number) => (
    <g transform={`translate(${x} ${y}) scale(${flip} 1)`} fill="#1f5d50">
      <path d="M-10 0Q20 180-14 420H22Q44 180 12 0Z" fill="#6b4a35" />
      {[-158, -120, -62, -22, 18].map((a) => (
        <path key={a} d="M0 0Q90-52 190 14Q92-8 0 14Z" transform={`rotate(${a})`} />
      ))}
      <circle cx="-8" cy="16" r="13" fill="#4a3325" />
      <circle cx="14" cy="20" r="13" fill="#4a3325" />
    </g>
  );
  return (
    <>
      <circle cx={between(rand, 660, 760)} cy="330" r="80" fill="#fff0c2" />
      <path d="M0 470H1200V640H0Z" fill="#4f9f9d" />
      <g fill="#e9f5e4" opacity="0.6">
        {Array.from({ length: 12 }, (_, i) => (
          <rect key={i} x={between(rand, 0, 1140)} y={between(rand, 486, 580)} width={between(rand, 40, 110)} height="5" rx="2" />
        ))}
      </g>
      <path d="M0 620Q300 570 640 610T1200 590V800H0Z" fill="#edd39a" />
      <path d="M0 720Q360 670 760 715T1200 700V800H0Z" fill="#d9b878" />
      {palm(500, 250, 1)}
      {palm(930, 270, -1)}
      <path d="M512 470Q720 640 918 480Q720 740 512 470Z" fill="#e0704f" />
      <path d="M512 470Q720 640 918 480" fill="none" stroke="#fbe6c0" strokeWidth="6" />
    </>
  );
}

export const HEALING_SCENES: Scene[] = [
  { sky: "linear-gradient(#2f7a78, #e6cf8e 62%)", draw: Terraces },
  { sky: "linear-gradient(#8fc1a0, #f0e2a4 75%)", draw: BambooPath },
  { sky: "linear-gradient(#57a6a3, #f6dfae 62%)", draw: PalmHammock },
];
