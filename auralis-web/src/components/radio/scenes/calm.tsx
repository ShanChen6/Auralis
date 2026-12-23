import { type Rand, type Scene, Stars, between } from "./shared";

/** Đêm mưa trên những mái nhà còn sáng đèn */
function RainyTown(rand: Rand) {
  const houses = [
    [-40, 520, 210], [150, 470, 170], [310, 540, 190], [490, 455, 180], [660, 510, 210], [860, 440, 170], [1020, 530, 230],
  ].map(([x, y, w]) => [x, y + between(rand, -55, 45), w]);
  return (
    <>
      <circle cx={between(rand, 600, 860)} cy={between(rand, 190, 290)} r={between(rand, 54, 84)} fill="#f3d9a4" opacity="0.9" />
      <path d="M0 470h90v-60h80v40h120v-90h70v70h150v-50h90v80h130v-110h60v90h140v-50h100v70h170v400H0Z" fill="#27455a" />
      {houses.map(([x, y, w], i) => (
        <g key={x}>
          <path d={`M${x - 18} ${y}L${x + w / 2} ${y - 74}L${x + w + 18} ${y}Z`} fill="#0f2231" />
          <rect x={x} y={y} width={w} height="380" fill={i % 2 ? "#17303f" : "#132a39"} />
          {[0, 1, 2, 3].map((n) => (
            <rect
              key={n}
              x={x + 30 + (n % 2) * (w / 2 - 6)}
              y={y + 38 + Math.floor(n / 2) * 96}
              width="36"
              height="50"
              fill={rand() > 0.45 ? "#f6b64b" : "#27495b"}
            />
          ))}
        </g>
      ))}
      <g stroke="#cfe3ea" strokeWidth="2.5" strokeLinecap="round" opacity="0.42">
        {Array.from({ length: 44 }, (_, i) => {
          const x = between(rand, 0, 1240);
          const y = between(rand, 0, 720);
          return <path key={i} d={`M${x} ${y}l-13 48`} />;
        })}
      </g>
    </>
  );
}

/** Tách trà nóng bên cửa sổ đêm mưa */
function TeaWindow(rand: Rand) {
  return (
    <>
      <path d="M0 470h140v-70h110v110h120v-60h130v90h120v-130h90v70h140v-40h120v80h230v280H0Z" fill="#2c4a5e" />
      {Array.from({ length: 16 }, (_, i) => (
        <rect key={i} x={between(rand, 20, 1160)} y={between(rand, 500, 590)} width="20" height="26" fill="#f6b64b" opacity="0.8" />
      ))}
      <g stroke="#cfe3ea" strokeWidth="3" strokeLinecap="round" opacity="0.4">
        {Array.from({ length: 36 }, (_, i) => (
          <path key={i} d={`M${between(rand, 0, 1220)} ${between(rand, 0, 560)}l-9 44`} />
        ))}
      </g>
      <path d="M452 0h26v640h-26ZM952 0h26v640h-26ZM0 236h1200v18H0Z" fill="#101f2b" />
      <path d="M0 620H1200V800H0Z" fill="#5b3b2c" />
      <path d="M0 620H1200V644H0Z" fill="#7a5038" />
      <ellipse cx="720" cy="626" rx="132" ry="18" fill="#d9cdb8" />
      <path d="M632 500h172q-4 118-62 122h-50q-56-6-60-122Z" fill="#f1e7d3" />
      <path d="M800 522q58-6 52 34t-68 38" fill="none" stroke="#f1e7d3" strokeWidth="14" />
      <ellipse cx="718" cy="500" rx="86" ry="14" fill="#a4602c" />
      <path d="M690 470q-24-34 4-66t-2-70M744 470q24-32-2-62t6-60" fill="none" stroke="#fff" strokeWidth="8" strokeLinecap="round" opacity="0.45" />
    </>
  );
}

/** Đầm sen dưới trăng */
function LotusPond(rand: Rand) {
  const pads = [[210, 640, 100], [430, 720, 120], [560, 590, 78], [905, 620, 104], [1080, 710, 120], [760, 735, 130]];
  return (
    <>
      <Stars rand={rand} count={22} maxY={260} />
      <circle cx={between(rand, 780, 880)} cy="220" r="78" fill="#f3e3b8" />
      <path d="M0 440Q200 380 420 430T860 420T1200 400V520H0Z" fill="#1c4450" />
      <path d="M0 480H1200V800H0Z" fill="#17404c" />
      <g fill="#f3e3b8" opacity="0.35">
        {[0, 1, 2, 3, 4].map((i) => (
          <rect key={i} x={between(rand, 740, 800)} y={500 + i * 26} width={between(rand, 80, 150)} height="6" rx="3" />
        ))}
      </g>
      {pads.map(([x, y, r], i) => (
        <g key={i}>
          <ellipse cx={x} cy={y} rx={r} ry={r * 0.3} fill={i % 2 ? "#3c7d62" : "#2f6b57"} />
          <path d={`M${x} ${y}L${x + r} ${y - r * 0.16}L${x + r} ${y + r * 0.1}Z`} fill="#17404c" />
        </g>
      ))}
      <path d="M690 700Q704 620 690 520M850 640Q842 560 860 480" fill="none" stroke="#3c7d62" strokeWidth="9" />
      {[[690, 510, 1], [860, 474, 0.66]].map(([x, y, k]) => (
        <g key={x} transform={`translate(${x} ${y}) scale(${k})`}>
          <path d="M0 22Q-120 0-104-66Q-40-50 0 22Q40-50 104-66Q120 0 0 22Z" fill="#e88fa6" />
          <path d="M0 22Q-82-34-56-110Q-10-76 0 22Q10-76 56-110Q82-34 0 22Z" fill="#f4b3c1" />
          <path d="M0 24Q-42-54 0-128Q42-54 0 24Z" fill="#fbd9de" />
        </g>
      ))}
    </>
  );
}

export const CALM_SCENES: Scene[] = [
  { sky: "linear-gradient(#14283a, #4d7182 75%)", draw: RainyTown },
  { sky: "linear-gradient(#1b3145, #55788a 80%)", draw: TeaWindow },
  { sky: "linear-gradient(#10283a, #33646e 60%)", draw: LotusPond },
];
