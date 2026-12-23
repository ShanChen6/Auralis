import { type Rand, type Scene, between } from "./shared";

/** Chuyến tàu sớm chạy ngang đường chân trời */
function DawnTrain(rand: Rand) {
  const peak = between(rand, -40, 40);
  return (
    <>
      <circle cx="770" cy="430" r="120" fill="#ffe0a3" />
      <path d={`M0 470L190 ${330 + peak}L330 430L480 350L650 480L900 ${390 - peak}L1040 440L1200 350V800H0Z`} fill="#4b6f86" />
      <path d="M0 530Q300 460 600 510T1200 490V800H0Z" fill="#2c5268" />
      <path d="M0 590H1200V800H0Z" fill="#17384a" />
      <g fill="#0d2533">
        {[180, 366, 552].map((x) => (
          <rect key={x} x={x} y="508" width="178" height="68" rx="8" />
        ))}
        <path d="M738 508h112q58 4 82 68H738Z" />
        <rect x="0" y="586" width="1200" height="7" />
        {[210, 320, 396, 506, 582, 692, 770, 880].map((x) => (
          <circle key={x} cx={x} cy="578" r="12" />
        ))}
      </g>
      <g fill="#ffc55c">
        {[196, 238, 280, 322, 382, 424, 466, 508, 568, 610, 652, 694, 754, 796].map((x) => (
          <rect key={x} x={x} y="524" width="26" height="24" rx="3" />
        ))}
        <path d="M842 524h18q20 6 28 24h-46Z" />
      </g>
      <path d="M924 562L1200 530V612L924 572Z" fill="#ffe0a3" opacity="0.35" />
      <path d="M0 700Q300 650 640 690T1200 670V800H0Z" fill="#0f2a39" />
    </>
  );
}

/** Ngọn hải đăng lúc bình minh */
function Lighthouse(rand: Rand) {
  return (
    <>
      <circle cx="470" cy="470" r="96" fill="#fff0c0" />
      <path d="M0 480H1200V800H0Z" fill="#2d7088" />
      <g fill="#ffe3ae" opacity="0.7">
        {Array.from({ length: 9 }, (_, i) => (
          <rect key={i} x={470 - (40 + i * 9) + between(rand, -20, 20)} y={494 + i * 26} width={80 + i * 18} height="6" rx="3" />
        ))}
      </g>
      <path d="M790 262L1200 150V330Z" fill="#fff0c0" opacity="0.4" />
      <path d="M720 262L300 190V320Z" fill="#fff0c0" opacity="0.3" />
      <path d="M560 660Q640 560 760 566T1010 640Q1110 660 1200 640V800H500Z" fill="#17404f" />
      <path d="M712 312h86l26 262H686Z" fill="#fbf1de" />
      <path d="M706 372h98l7 62H700ZM695 494h120l6 60H689Z" fill="#d9543f" />
      <path d="M698 298h114v16H698ZM724 236h62v62h-62Z" fill="#17404f" />
      <path d="M736 246h38v44h-38Z" fill="#ffd36b" />
      <path d="M714 238l41-42 41 42Z" fill="#d9543f" />
      <g fill="none" stroke="#17404f" strokeWidth="6" strokeLinecap="round">
        {[0, 1, 2, 3].map((i) => (
          <path key={i} d={`M${between(rand, 420, 660)} ${between(rand, 200, 380)}q16-16 30 0q16-16 30 0`} />
        ))}
      </g>
      <path d="M0 730Q300 700 620 728T1200 716V800H0Z" fill="#0f2f3d" />
    </>
  );
}

/** Cánh diều trên đồng lúa */
function KiteField(rand: Rand) {
  const kite = (x: number, y: number, k: number, a: string, b: string) => (
    <g transform={`translate(${x} ${y}) rotate(24) scale(${k})`}>
      <path d="M0-90L62 0L0 110L-62 0Z" fill={a} />
      <path d="M0-90L62 0H0ZM0 110L-62 0H0Z" fill={b} />
      <path d="M0 110q-34 40 0 76t0 76" fill="none" stroke={a} strokeWidth="8" strokeLinecap="round" />
    </g>
  );
  return (
    <>
      <g fill="#fff" opacity="0.75">
        {[[180, 170], [980, 330], [430, 360]].map(([x, y]) => (
          <path key={x} d={`M${x + between(rand, -30, 30)} ${y}h190q-4-42-50-36q-22-44-68-18q-52-10-72 54Z`} />
        ))}
      </g>
      <circle cx="930" cy="500" r="80" fill="#fff3c9" />
      <path d="M0 540Q260 470 560 520T1200 490V800H0Z" fill="#7fb069" />
      <path d="M0 610Q340 560 700 600T1200 580V800H0Z" fill="#5b9654" />
      <path d="M0 700Q300 650 660 690T1200 670V800H0Z" fill="#3b7547" />
      <path d="M612 596Q640 420 700 290M612 596Q760 500 868 220" fill="none" stroke="#2c4d3a" strokeWidth="3" />
      {kite(712, 262, 1, "#e4573d", "#f7b23f")}
      {kite(880, 196, 0.62, "#3d6fb0", "#8fc7e8")}
      <g fill="#23402f">
        <circle cx="600" cy="560" r="16" />
        <path d="M584 640q-2-62 16-64q20 2 18 64ZM610 584l24-14 6 8-26 20Z" />
      </g>
      <g stroke="#d9c667" strokeWidth="5" strokeLinecap="round">
        {Array.from({ length: 30 }, (_, i) => (
          <path key={i} d={`M${between(rand, 0, 1200)} ${between(rand, 700, 780)}l6-28`} />
        ))}
      </g>
    </>
  );
}

export const HOPEFUL_SCENES: Scene[] = [
  { sky: "linear-gradient(#25566f, #f4b27a 60%)", draw: DawnTrain },
  { sky: "linear-gradient(#2f6f8c, #fbc48d 66%)", draw: Lighthouse },
  { sky: "linear-gradient(#4fa3bf, #fde0a6 72%)", draw: KiteField },
];
