import { type Rand, type Scene, between } from "./shared";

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

/** Chiếc xe đạp cũ dựa tường vàng, giàn hoa giấy */
function OldBicycle(rand: Rand) {
  return (
    <>
      <path d="M0 0H1200V640H0Z" fill="#e0a24f" />
      <path d="M90 150h210v490H90Z" fill="#3f6b62" />
      <path d="M190 150h8v490h-8ZM90 380h210v8H90Z" fill="#2c4f49" />
      <path d="M0 590H1200V640H0Z" fill="#b56f3a" />
      <path d="M0 640H1200V800H0Z" fill="#6b3a35" />
      <g fill="none" stroke="#3a1f2c" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="600" cy="570" r="88" />
        <circle cx="850" cy="570" r="88" />
        <path d="M600 570L664 440H800L716 570ZM664 440L716 570M850 570L792 400L836 384M650 408L664 440" />
      </g>
      <g stroke="#3a1f2c" strokeWidth="2" opacity="0.6">
        {[600, 850].map((x) =>
          [0, 30, 60, 90, 120, 150].map((a) => <path key={`${x}-${a}`} d={`M${x - 84} 570H${x + 84}`} transform={`rotate(${a} ${x} 570)`} />),
        )}
      </g>
      <path d="M618 396h66q8 14-12 18h-44Z" fill="#3a1f2c" />
      <path d="M790 408h96l-12 74h-72Z" fill="#8a5a36" />
      <path d="M400 0Q640 130 900 90T1200 190V0Z" fill="#4e7a4c" />
      {Array.from({ length: 46 }, (_, i) => {
        const x = between(rand, 430, 1190);
        return <circle key={i} cx={x} cy={between(rand, 0, 110 + (x - 430) / 9)} r={between(rand, 11, 20)} fill={i % 3 ? "#d6416f" : "#ee7d97"} />;
      })}
      {Array.from({ length: 8 }, (_, i) => (
        <ellipse key={i} cx={between(rand, 440, 1160)} cy={between(rand, 660, 760)} rx="11" ry="6" fill="#ee7d97" />
      ))}
    </>
  );
}

/** Chiếc radio cũ dưới ánh đèn bàn */
function OldRadio(rand: Rand) {
  return (
    <>
      <circle cx="905" cy="330" r="330" fill="#d9824f" opacity="0.35" />
      <circle cx="905" cy="330" r="210" fill="#f0ab65" opacity="0.4" />
      <path d="M120 110h230v280H120Z" fill="#3a1d30" />
      <path d="M136 126h198v248H136Z" fill="#7d4a5c" />
      <circle cx={between(rand, 200, 270)} cy="210" r="34" fill="#f3cf9a" />
      <path d="M136 320l70-54 60 44 68-40v104H136Z" fill="#4b2740" />
      <path d="M0 610H1200V800H0Z" fill="#3b1c26" />
      <path d="M0 610H1200V632H0Z" fill="#6d3a35" />
      <path d="M800 300L770 160" stroke="#2a1320" strokeWidth="6" />
      <rect x="520" y="370" width="320" height="236" rx="26" fill="#8e4b32" />
      <rect x="540" y="390" width="280" height="196" rx="14" fill="#efd9ae" />
      <circle cx="622" cy="490" r="72" fill="#5b2d3f" />
      {[56, 40, 24].map((r) => (
        <circle key={r} cx="622" cy="490" r={r} fill="none" stroke="#a35645" strokeWidth="5" />
      ))}
      <rect x="712" y="414" width="92" height="52" rx="6" fill="#f7b254" />
      <path d={`M${between(rand, 726, 790)} 416v48`} stroke="#b3261e" strokeWidth="5" />
      <circle cx="734" cy="520" r="20" fill="#5b2d3f" />
      <circle cx="784" cy="520" r="20" fill="#5b2d3f" />
      <path d="M560 370q120-70 240 0" fill="none" stroke="#2a1320" strokeWidth="12" />
      <path d="M940 330h20v270h-20ZM890 594h120v16H890Z" fill="#2a1320" />
      <path d="M886 220h128l50 124H836Z" fill="#f8cf86" />
    </>
  );
}

export const NOSTALGIC_SCENES: Scene[] = [
  { sky: "linear-gradient(#46264d, #e07f55 70%)", draw: OldStreet },
  { sky: "linear-gradient(#d98f4e, #f0bd72)", draw: OldBicycle },
  { sky: "linear-gradient(#5b2d3f, #a35645)", draw: OldRadio },
];
