import { type Rand, type Scene, Stars, between } from "./shared";

/** Ngôi nhà duy nhất còn sáng đèn dưới trời sao */
function LoneHouse(rand: Rand) {
  return (
    <>
      <Stars rand={rand} count={54} maxY={460} />
      <path d="M880 170a62 62 0 1 0 52 96a50 50 0 1 1-52-96Z" fill="#dfe8f7" />
      <path d="M0 560Q260 450 560 530T1200 470V800H0Z" fill="#233f66" />
      <path d="M0 690Q380 500 760 575T1200 640V800H0Z" fill="#132845" />
      <g fill="#0a1730">
        <path d="M640 492l74-58 74 58Z" />
        <rect x="656" y="490" width="116" height="90" />
        <rect x="742" y="436" width="16" height="40" />
        <path d="M520 580V470M850 590V500" stroke="#0a1730" strokeWidth="8" />
        <ellipse cx="520" cy="452" rx="34" ry="56" />
        <ellipse cx="850" cy="484" rx="28" ry="46" />
      </g>
      <rect x="696" y="516" width="38" height="38" fill="#ffc861" />
      <path d="M696 554h38l64 130H650Z" fill="#ffc861" opacity="0.16" />
      <path d="M0 760Q400 690 800 740T1200 730V800H0Z" fill="#0a1730" />
    </>
  );
}

/** Chú mèo ngồi một mình trên mái nhà */
function RooftopCat(rand: Rand) {
  return (
    <>
      <Stars rand={rand} count={44} maxY={420} />
      <circle cx="740" cy="330" r="150" fill="#ecebf7" />
      <circle cx="690" cy="290" r="20" fill="#d3d4ea" />
      <circle cx="790" cy="380" r="28" fill="#d3d4ea" />
      <path d="M0 520h120v-50h90v80h140v-100h80v70h160v-30h90v320H0ZM860 560h110v-80h90v50h140v270H860Z" fill="#26305e" />
      {Array.from({ length: 6 }, (_, i) => (
        <rect key={i} x={i < 3 ? 60 + i * 150 : 900 + (i - 3) * 100} y={between(rand, 570, 620)} width="20" height="28" fill="#7f8cc4" opacity="0.6" />
      ))}
      <path d="M330 800L560 560H930L1160 800Z" fill="#10163a" />
      <path d="M540 548h410v18H540Z" fill="#1c2450" />
      <path d="M860 470h54v90h-54ZM850 460h74v16h-74Z" fill="#10163a" />
      <g fill="#0a0e28">
        <path d="M664 550Q650 456 706 424Q762 446 756 550Z" />
        <circle cx="706" cy="404" r="35" />
        <path d="M676 390l-4-46 32 24ZM736 390l4-46-32 24Z" />
        <path d="M744 546Q820 556 812 492Q808 470 794 480Q800 530 744 524Z" />
      </g>
    </>
  );
}

/** Cây đứng một mình trên đảo nhỏ giữa hồ */
function IslandTree(rand: Rand) {
  return (
    <>
      <Stars rand={rand} count={40} maxY={360} />
      <path d="M0 470L200 350L380 450L560 340L760 460L960 360L1200 460V480H0Z" fill="#2b566d" />
      <path d="M0 476H1200V800H0Z" fill="#1f485e" />
      <path d="M0 476L200 580L380 500L560 590L760 490L960 570L1200 490V476Z" fill="#1a3d52" />
      <ellipse cx="720" cy="556" rx="190" ry="26" fill="#0b1f2f" />
      <path d="M560 552Q720 486 880 552Z" fill="#123044" />
      <path d="M706 530Q716 440 700 380h30Q734 450 744 530Z" fill="#0b1f2f" />
      <g fill="#0f2b3d">
        <circle cx="650" cy="350" r="68" />
        <circle cx="720" cy="296" r="86" />
        <circle cx="796" cy="350" r="66" />
        <circle cx="722" cy="370" r="70" />
      </g>
      <path d="M662 280a86 86 0 0 1 108-52" fill="none" stroke="#8fb9c6" strokeWidth="6" strokeLinecap="round" opacity="0.6" />
      <g fill="#a8cbd4">
        {Array.from({ length: 16 }, (_, i) => (
          <rect key={i} x={between(rand, 0, 1120)} y={between(rand, 600, 760)} width={between(rand, 40, 120)} height="4" rx="2" opacity="0.4" />
        ))}
      </g>
      <ellipse cx="722" cy="650" rx="120" ry="52" fill="#0f2b3d" opacity="0.6" />
    </>
  );
}

export const LONELY_SCENES: Scene[] = [
  { sky: "linear-gradient(#0d1a33, #3f6193 75%)", draw: LoneHouse },
  { sky: "linear-gradient(#141b3c, #4a5a94 80%)", draw: RooftopCat },
  { sky: "linear-gradient(#0e2238, #4b7f94 58%)", draw: IslandTree },
];
