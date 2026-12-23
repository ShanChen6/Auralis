import { type Rand, type Scene, between } from "./shared";

/** Đỉnh núi đón mặt trời lên */
function Summit(rand: Rand) {
  const tilt = between(rand, -30, 30);
  return (
    <>
      <circle cx={690 + tilt} cy="300" r="130" fill="#ffd27a" />
      <path d="M0 520L220 360L400 500L560 400L760 540L980 350L1200 500V800H0Z" fill="#a8483a" />
      <path d="M180 800L690 310L1200 800Z" fill="#6e2734" />
      <path d="M690 310L790 406L735 440L700 412L650 452L598 398Z" fill="#ffe3bd" />
      <path d="M690 310L1200 800H760L700 412Z" fill="#4c1a2b" opacity="0.55" />
      <path d="M0 640L260 520L520 690L820 600L1200 720V800H0Z" fill="#3a1424" />
      <path d="M560 800Q640 720 600 670T690 560T668 470" fill="none" stroke="#ffcf8a" strokeWidth="7" strokeLinecap="round" strokeDasharray="4 18" />
    </>
  );
}

/** Con đường chạy thẳng về phía mặt trời */
function SunriseRoad(rand: Rand) {
  return (
    <>
      <g stroke="#ffe2a0" strokeWidth="12" strokeLinecap="round" opacity="0.55">
        {[-80, -60, -40, -20, 0, 20, 40, 60, 80].map((a) => (
          <path key={a} d={`M720 ${between(rand, 150, 190)}V230`} transform={`rotate(${a} 720 460)`} />
        ))}
      </g>
      <circle cx="720" cy="460" r="170" fill="#ffe7ae" />
      <path d="M0 500L180 400L360 490L520 410L660 480H800L930 400L1080 480L1200 420V800H0Z" fill="#b94f3f" />
      <path d="M0 480H1200V800H0Z" fill="#7b2f3b" />
      <path d="M0 560Q260 500 690 480H0ZM1200 540Q1000 490 750 480H1200Z" fill="#9a3d3e" />
      <path d="M704 480h32L1010 800H400Z" fill="#33182a" />
      <path d="M717 492h6l4 36h-12ZM712 552h16l8 54h-32ZM700 634h40l16 90h-72Z" fill="#ffd98f" />
      {[[560, 520, 30], [500, 560, 54], [400, 620, 92], [880, 520, 30], [946, 560, 54], [1056, 620, 92]].map(([x, y, h]) => (
        <path key={x} d={`M${x} ${y - h * 1.5}l${h * 0.4} ${h * 1.5}h-${h * 0.8}Z`} fill="#4a1c2f" />
      ))}
    </>
  );
}

/** Khinh khí cầu bay qua dãy núi */
function Balloons(rand: Rand) {
  const balloon = (x: number, y: number, k: number, a: string, b: string) => (
    <g transform={`translate(${x} ${y}) scale(${k})`}>
      <path d="M0-130C-92-130-120-60-112-14C-104 44-40 84-26 120H26C40 84 104 44 112-14C120-60 92-130 0-130Z" fill={a} />
      <path d="M0-130C-46-124-62-60-56-14C-50 44-20 84-12 120H12C20 84 50 44 56-14C62-60 46-130 0-130Z" fill={b} />
      <path d="M-24 120L-18 162M24 120L18 162" stroke="#3a1424" strokeWidth="4" />
      <rect x="-24" y="160" width="48" height="34" rx="6" fill="#3a1424" />
    </g>
  );
  return (
    <>
      <circle cx="560" cy="450" r="110" fill="#ffe0a0" />
      <path d="M0 540L200 420L360 520L540 430L720 550L960 410L1200 530V800H0Z" fill="#b34a45" />
      <path d="M0 640L240 520L470 640L700 560L940 660L1200 560V800H0Z" fill="#74283b" />
      <path d="M0 730Q300 670 640 716T1200 690V800H0Z" fill="#3a1424" />
      {balloon(735 + between(rand, -20, 20), 300, 1, "#e4473f", "#ffd27a")}
      {balloon(930, 220 + between(rand, -20, 30), 0.5, "#2f7f8c", "#bfe3d6")}
      {balloon(430, 230 + between(rand, -20, 30), 0.4, "#f6a13a", "#fff0cf")}
    </>
  );
}

export const MOTIVATED_SCENES: Scene[] = [
  { sky: "linear-gradient(#7a2b3f, #f39a4f 65%)", draw: Summit },
  { sky: "linear-gradient(#a83c4a, #ffc163 62%)", draw: SunriseRoad },
  { sky: "linear-gradient(#8a3550, #ffb066 70%)", draw: Balloons },
];
