import { type Rand, type Scene, between } from "./shared";

/** Nhành hoa sữa bên khung cửa sáng */
function Blossoms(rand: Rand) {
  const clusters = [
    [430, 215], [540, 270], [650, 225], [735, 330], [850, 290], [930, 390], [610, 400], [300, 165], [1010, 300], [800, 460],
  ];
  return (
    <>
      <circle cx="690" cy="360" r="235" fill="#f3a37b" opacity="0.55" />
      <circle cx="690" cy="360" r="150" fill="#fbd3a0" opacity="0.8" />
      <path d="M0 640Q300 560 620 630T1200 600V800H0Z" fill="#4a1a35" />
      <path d="M0 720Q360 650 700 712T1200 690V800H0Z" fill="#331127" />
      <path
        d="M-20 60Q240 130 460 220T900 330T1230 300M460 220Q560 330 620 405M700 285Q780 360 805 465M850 318Q900 370 935 392"
        fill="none"
        stroke="#381228"
        strokeWidth="13"
        strokeLinecap="round"
      />
      {clusters.map(([x, y], i) => (
        <g key={i} transform={`translate(${x + between(rand, -12, 12)} ${y + between(rand, -10, 10)})`}>
          <path d="M-56 8Q-30-26 0 0Q-28 26-56 8ZM56 14Q30-24 0 0Q26 30 56 14Z" fill="#5d3a4c" />
          {[[0, -20], [21, -5], [13, 20], [-14, 19], [-21, -7], [0, 1]].map(([dx, dy], n) => (
            <circle key={n} cx={dx} cy={dy} r="14" fill={n === 5 ? "#f6c667" : "#fff1e6"} />
          ))}
        </g>
      ))}
      {Array.from({ length: 9 }, (_, i) => (
        <circle key={i} cx={between(rand, 300, 950)} cy={between(rand, 500, 690)} r="6" fill="#ffe6d8" opacity="0.85" />
      ))}
    </>
  );
}

/** Đèn lồng soi bóng bên sông */
function RiverLanterns(rand: Rand) {
  const lanterns = [[330, 190, "#f2a33c"], [480, 250, "#e4574f"], [630, 280, "#f6c65b"], [780, 270, "#ef7f8f"], [930, 225, "#f2a33c"], [1070, 160, "#e4574f"]] as const;
  return (
    <>
      <path d="M0 400h150v-60l80-50 80 50v60h130v-40l90-54 90 54v40h120v-70l86-50 86 50v70h288v160H0Z" fill="#5a2447" />
      {Array.from({ length: 13 }, (_, i) => (
        <rect key={i} x={40 + i * 90} y={430 + (i % 2) * 16} width="30" height="42" fill={rand() > 0.35 ? "#f9c56f" : "#43193a"} />
      ))}
      <path d="M0 540H1200V800H0Z" fill="#3a1840" />
      <path d="M0 540H1200V554H0Z" fill="#2a1030" />
      <path d="M180 90Q660 330 1200 80" fill="none" stroke="#24102b" strokeWidth="5" />
      {lanterns.map(([x, y, fill], i) => (
        <g key={x}>
          <circle cx={x} cy={y + 50} r="78" fill={fill} opacity="0.2" />
          <path d={`M${x} ${y - 24}v24`} stroke="#24102b" strokeWidth="5" />
          <ellipse cx={x} cy={y + 50} rx="46" ry="52" fill={fill} />
          <path d={`M${x} ${y - 2}v104M${x - 24} ${y + 6}q-14 44 0 88M${x + 24} ${y + 6}q14 44 0 88`} fill="none" stroke="#7a2438" strokeWidth="3" opacity="0.6" />
          <path d={`M${x - 20} ${y - 6}h40v10h-40ZM${x - 20} ${y + 96}h40v10h-40ZM${x - 3} ${y + 106}h6v34h-6Z`} fill="#7a2438" />
          {[0, 1, 2, 3].map((n) => (
            <rect key={n} x={x - 34 + n * 5 + between(rand, -8, 8)} y={580 + n * 34 + (i % 2) * 10} width={68 - n * 10} height="8" rx="4" fill={fill} opacity={0.75 - n * 0.14} />
          ))}
        </g>
      ))}
    </>
  );
}

/** Hai người chung một chiếc ô dưới trăng */
function SharedUmbrella(rand: Rand) {
  return (
    <>
      <circle cx="710" cy="360" r="220" fill="#fbd5b0" />
      <path d="M0 590Q300 530 640 580T1200 550V800H0Z" fill="#6b2a50" />
      <path d="M620 590Q560 690 420 800H1010Q850 680 800 590Z" fill="#a34e67" />
      <path d="M0 680Q220 630 520 700L420 800H0ZM1200 640Q1000 620 905 700L1010 800H1200Z" fill="#401a3a" />
      <g fill="#2b1029">
        <circle cx="676" cy="452" r="26" />
        <path d="M640 640Q636 490 676 484Q712 490 706 640ZM650 636h18v66h-18ZM682 636h18v66h-18Z" />
        <circle cx="752" cy="470" r="24" />
        <path d="M712 652Q726 506 752 500Q780 506 800 652ZM734 648h15v54h-15ZM762 648h15v54h-15Z" />
        <path d="M711 344h7v180h-7Z" />
      </g>
      <path d="M560 424Q580 304 715 298Q850 304 870 424Q844 402 818 424Q792 402 766 424Q740 402 715 424Q690 402 664 424Q638 402 612 424Q586 402 560 424Z" fill="#d8475f" />
      <path d="M715 298Q650 330 664 424Q690 402 715 424Q740 402 766 424Q780 330 715 298Z" fill="#f0788a" />
      {Array.from({ length: 22 }, (_, i) => (
        <ellipse key={i} cx={between(rand, 260, 1160)} cy={between(rand, 90, 740)} rx="9" ry="5" fill="#ffd3d6" opacity="0.9" />
      ))}
    </>
  );
}

export const ROMANTIC_SCENES: Scene[] = [
  { sky: "linear-gradient(#5b1f40, #d9706c 80%)", draw: Blossoms },
  { sky: "linear-gradient(#3b1a44, #b04a63 85%)", draw: RiverLanterns },
  { sky: "linear-gradient(#4a2150, #e08a86 80%)", draw: SharedUmbrella },
];
