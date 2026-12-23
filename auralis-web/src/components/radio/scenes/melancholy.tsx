import { type Rand, type Scene, Stars, between } from "./shared";

/** Con thuyền nhỏ dưới vệt trăng */
function MoonSea(rand: Rand) {
  return (
    <>
      <Stars rand={rand} count={26} maxY={330} />
      <circle cx="720" cy="280" r="92" fill="#e4e6f4" />
      <path d="M0 460H1200V800H0Z" fill="#2b3a66" />
      <path d="M0 460Q150 410 330 460ZM900 460Q1060 395 1200 440V460Z" fill="#24305a" />
      <g fill="#d7dcf2">
        {Array.from({ length: 11 }, (_, i) => {
          const w = 60 + i * 15 + between(rand, -24, 24);
          return <rect key={i} x={720 - w / 2 + between(rand, -16, 16)} y={474 + i * 28} width={w} height="6" rx="3" opacity={0.75 - i * 0.05} />;
        })}
      </g>
      <path d="M560 566h180q-24 42-62 42h-60q-40 0-58-42Z" fill="#111a36" />
      <path d="M644 566V440l74 112h-74Z" fill="#f0c98a" />
      <path d="M0 720Q200 690 400 720T800 720T1200 715V800H0Z" fill="#1b2649" />
    </>
  );
}

/** Ghế đá trống dưới gốc cây rụng lá */
function EmptyBench(rand: Rand) {
  return (
    <>
      <circle cx="560" cy="270" r="74" fill="#dfe0ea" opacity="0.8" />
      <path d="M0 480Q220 410 480 470T900 450T1200 440V800H0Z" fill="#8a91ab" />
      <path d="M0 560Q300 520 620 560T1200 540V800H0Z" fill="#5d6887" />
      <path d="M0 650Q380 610 760 640T1200 630V800H0Z" fill="#394362" />
      <g fill="none" stroke="#252c47" strokeLinecap="round">
        <path d="M905 660Q880 520 900 380Q910 270 880 130" strokeWidth="30" />
        <path d="M898 430Q800 350 700 330M900 350Q990 270 1080 250M890 260Q820 180 750 160M886 210Q940 130 1000 90" strokeWidth="14" />
        <path d="M790 350Q760 290 720 270M990 280Q1030 210 1090 190M820 190Q800 130 810 80M760 336Q730 370 690 380" strokeWidth="7" />
      </g>
      <g fill="#252c47">
        <path d="M560 560h240v14H560ZM560 520h240v12H560ZM560 612h256v16H560ZM576 520h12v150h-12ZM776 520h12v150h-12Z" />
      </g>
      {Array.from({ length: 24 }, (_, i) => (
        <ellipse
          key={i}
          cx={between(rand, 480, 1120)}
          cy={i < 12 ? between(rand, 160, 600) : between(rand, 670, 750)}
          rx="12"
          ry="6"
          transform={`rotate(${between(rand, -40, 40)} 800 500)`}
          fill={i % 3 ? "#c98a5e" : "#dba876"}
        />
      ))}
    </>
  );
}

/** Cây cầu sắt chìm trong sương */
function FogBridge(rand: Rand) {
  const spans = [-140, 160, 460, 760, 1060];
  return (
    <>
      <circle cx={between(rand, 640, 760)} cy="210" r="66" fill="#e6e6ef" opacity="0.85" />
      <path d="M0 440Q240 370 520 430T1200 400V560H0Z" fill="#7d86a8" />
      <path d="M0 520H1200V800H0Z" fill="#4e5a83" />
      <g fill="none" stroke="#1f2747" strokeWidth="11" strokeLinejoin="round">
        {spans.map((x) => (
          <path key={x} d={`M${x} 480L${x + 60} 350L${x + 150} 296L${x + 240} 350L${x + 300} 480M${x + 60} 350V480M${x + 150} 296V480M${x + 240} 350V480M${x + 60} 350L${x + 150} 480L${x + 240} 350`} />
        ))}
      </g>
      <path d="M0 474H1200V498H0Z" fill="#1f2747" />
      {spans.map((x) => (
        <path key={x} d={`M${x - 16} 498h32l10 150h-52Z`} fill="#2a3358" />
      ))}
      <g fill="#dfe2ee">
        <rect x="-60" y="430" width="620" height="34" rx="17" opacity="0.35" />
        <rect x="620" y="560" width="700" height="40" rx="20" opacity="0.28" />
        <rect x="180" y="620" width="520" height="30" rx="15" opacity="0.2" />
      </g>
      <path d="M0 720Q300 690 640 716T1200 700V800H0Z" fill="#2a3358" />
      <g fill="none" stroke="#1f2747" strokeWidth="5" strokeLinecap="round">
        {[0, 1, 2].map((i) => (
          <path key={i} d={`M${between(rand, 520, 860)} ${between(rand, 170, 270)}q14-14 26 0q14-14 26 0`} />
        ))}
      </g>
    </>
  );
}

export const MELANCHOLY_SCENES: Scene[] = [
  { sky: "linear-gradient(#1c2547, #6d7fae 62%)", draw: MoonSea },
  { sky: "linear-gradient(#5f6c8f, #b3b4c4 75%)", draw: EmptyBench },
  { sky: "linear-gradient(#46527a, #a3a9c4 70%)", draw: FogBridge },
];
