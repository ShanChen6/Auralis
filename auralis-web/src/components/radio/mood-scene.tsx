import type { ReactNode } from "react";
import type { MoodTag } from "@/lib/format";

/**
 * Cảnh minh họa cho từng tâm trạng, vẽ bằng SVG phẳng (không cần tải ảnh).
 * Khung 1200×800 và bị cắt theo khung chứa: chủ thể nằm quanh x = 620–860 để
 * còn thấy được cả khi cắt vuông, cắt dọc (điện thoại) lẫn cắt ngang (sân khấu trang chủ).
 */

type Rand = () => number;

function hash(text: string): number {
  let h = 0;
  for (const ch of text) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  return h;
}

/** Số ngẫu nhiên cố định theo slug, chỉ dùng phép nguyên nên server và trình duyệt cho cùng kết quả */
function createRand(seed: number): Rand {
  let s = seed % 2147483647 || 1;
  return () => {
    s = (s * 48271) % 2147483647;
    return s / 2147483647;
  };
}

const between = (rand: Rand, min: number, max: number) => Math.round(min + rand() * (max - min));

function Stars({ rand, count, maxY }: { rand: Rand; count: number; maxY: number }) {
  return Array.from({ length: count }, (_, i) => (
    <circle key={i} cx={between(rand, 0, 1200)} cy={between(rand, 20, maxY)} r={between(rand, 10, 28) / 10} fill="#fff" opacity="0.7" />
  ));
}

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

/** Con phố cũ lúc chiều tàn, cột đèn và dây điện */
function OldStreet(rand: Rand) {
  const birds = Array.from({ length: 5 }, () => between(rand, 330, 660));
  return (
    <>
      <circle cx="560" cy="430" r="120" fill="#f7b267" />
      <path d="M0 470L170 400L340 470V800H0Z" fill="#6b2f45" />
      <path d="M300 520L470 460L640 520V800H300Z" fill="#7c3a49" />
      <path d="M860 450L1040 370L1220 450V800H860Z" fill="#5a273f" />
      <path d="M0 640H1200V800H0Z" fill="#331829" />
      {[60, 150, 240, 370, 470, 930, 1030, 1130].map((x, i) => (
        <rect key={x} x={x} y={i % 2 ? 560 : 540} width="38" height="60" fill={rand() > 0.4 ? "#f9c56f" : "#43203a"} />
      ))}
      <path d="M0 250Q380 340 752 262Q1000 330 1200 250M0 290Q380 372 752 290Q1000 362 1200 286" fill="none" stroke="#2a1324" strokeWidth="4" />
      {birds.map((x, i) => (
        <ellipse key={i} cx={x} cy="299" rx="10" ry="8" fill="#2a1324" />
      ))}
      <path d="M744 230h16v450h-16ZM690 262h124v10H690ZM752 330h84v10h-84Z" fill="#2a1324" />
      <path d="M808 340h52l16 36h-84Z" fill="#2a1324" />
      <path d="M796 376h76l92 304H704Z" fill="#fbd58a" opacity="0.22" />
      <ellipse cx="834" cy="378" rx="34" ry="8" fill="#fde2a6" />
    </>
  );
}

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

const SCENES: Record<MoodTag, { sky: string; draw: (rand: Rand) => ReactNode }> = {
  CALM: { sky: "linear-gradient(#14283a, #4d7182 75%)", draw: RainyTown },
  HEALING: { sky: "linear-gradient(#2f7a78, #e6cf8e 62%)", draw: Terraces },
  NOSTALGIC: { sky: "linear-gradient(#46264d, #e07f55 70%)", draw: OldStreet },
  MELANCHOLY: { sky: "linear-gradient(#1c2547, #6d7fae 62%)", draw: MoonSea },
  ROMANTIC: { sky: "linear-gradient(#5b1f40, #d9706c 80%)", draw: Blossoms },
  HOPEFUL: { sky: "linear-gradient(#25566f, #f4b27a 60%)", draw: DawnTrain },
  LONELY: { sky: "linear-gradient(#0d1a33, #3f6193 75%)", draw: LoneHouse },
  MOTIVATED: { sky: "linear-gradient(#7a2b3f, #f39a4f 65%)", draw: Summit },
};

export function MoodScene({ slug, mood }: { slug: string; mood: MoodTag }) {
  const scene = SCENES[mood] ?? SCENES.CALM;
  const seed = hash(slug);
  // Lệch nhẹ tông màu để hai bài cùng tâm trạng không trông y hệt nhau
  const tint = [0, -10, 7, -16][seed % 4];
  return (
    <svg
      viewBox="0 0 1200 800"
      preserveAspectRatio="xMidYMid slice"
      className="block size-full"
      style={{ background: scene.sky, filter: tint ? `hue-rotate(${tint}deg)` : undefined }}
      aria-hidden
    >
      {scene.draw(createRand(seed))}
    </svg>
  );
}
