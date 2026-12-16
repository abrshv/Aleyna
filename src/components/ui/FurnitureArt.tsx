import type { Scene } from "@/data/categories";

/** Original illustrated placeholder scenes. Replaced per slot by real photos (see src/config/images.ts). */
const C = { wall: "#EFE9E0", wall2: "#E6DED2", floor: "#D9CFBF", wal: "#79583F", dk: "#5C3D2A", lt: "#A8835F", g1: "#B9B2A7", g2: "#C9C3B8", g3: "#A8A094", cream: "#F4EEE3", rust: "#7A4E3B", green: "#6B7A55" };

function Sofa({ s = 1, x = 0 }: { s?: number; x?: number }) {
  return (
    <g transform={`translate(${x} ${380 - 380 * s}) scale(${s})`}>
      <rect x="70" y="245" width="260" height="70" rx="14" fill={C.g2} />
      <rect x="60" y="290" width="280" height="62" rx="12" fill={C.g1} />
      <rect x="42" y="272" width="40" height="82" rx="13" fill={C.g3} />
      <rect x="318" y="272" width="40" height="82" rx="13" fill={C.g3} />
      <rect x="98" y="256" width="62" height="46" rx="8" fill={C.rust} />
      <rect x="240" y="256" width="62" height="46" rx="8" fill={C.rust} />
      <rect x="170" y="262" width="56" height="40" rx="8" fill={C.g3} />
      <rect x="70" y="352" width="7" height="20" fill={C.wal} /><rect x="323" y="352" width="7" height="20" fill={C.wal} />
    </g>
  );
}
function Table({ w = 260, y = 290, x = 70 }: { w?: number; y?: number; x?: number }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height="16" rx="2" fill={C.dk} />
      <rect x={x + 18} y={y + 16} width="8" height={380 - y - 16} fill={C.wal} /><rect x={x + w - 26} y={y + 16} width="8" height={380 - y - 16} fill={C.wal} />
    </g>
  );
}
function Chair({ x = 0 }: { x?: number }) {
  return (
    <g transform={`translate(${x} 0)`}>
      <rect x="150" y="205" width="100" height="95" rx="8" fill={C.lt} />
      {[168, 188, 208, 228].map((a) => <rect key={a} x={a} y="215" width="6" height="75" fill={C.wal} />)}
      <rect x="140" y="300" width="120" height="16" rx="3" fill={C.wal} />
      <rect x="148" y="316" width="8" height="64" fill={C.dk} /><rect x="244" y="316" width="8" height="64" fill={C.dk} />
    </g>
  );
}
function Vase({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M0 0c-14 0-18 22-18 34s6 18 18 18 18-6 18-18S14 0 0 0z" fill={C.cream} stroke={C.g3} strokeWidth="1" />
      <path d="M0 -4c2-24 14-40 26-46M0 -4c-2-18-12-32-22-38" stroke={C.green} strokeWidth="2" fill="none" />
      <circle cx="26" cy="-50" r="5" fill={C.green} /><circle cx="-22" cy="-42" r="4" fill={C.green} />
    </g>
  );
}

function Objects({ scene }: { scene: Scene }) {
  switch (scene) {
    case "tv-unit":
      return (
        <>
          <rect x="82" y="72" width="236" height="158" rx="4" fill={C.dk} />
          <rect x="91" y="81" width="218" height="140" rx="2" fill="#252525" />
          <rect x="99" y="89" width="202" height="124" rx="1" fill="#454545" />
          <rect x="60" y="280" width="280" height="28" rx="3" fill={C.wal} />
          <rect x="70" y="308" width="260" height="60" fill={C.lt} />
          <rect x="80" y="318" width="78" height="40" fill={C.cream} opacity=".55" />
          <rect x="164" y="318" width="92" height="40" fill={C.cream} opacity=".35" />
          <rect x="262" y="318" width="58" height="40" fill={C.cream} opacity=".55" />
          <path d="M160 318v40M258 318v40" stroke={C.dk} strokeWidth="3" />
          <circle cx="151" cy="338" r="3" fill={C.dk} /><circle cx="267" cy="338" r="3" fill={C.dk} />
          <rect x="74" y="368" width="252" height="10" fill={C.dk} />
          <Vase x={48} y={265} s={0.65} />
          <Vase x={350} y={265} s={0.65} />
        </>
      );
    case "kitchen":
      return (
        <>
          <rect x="52" y="112" width="296" height="104" fill={C.cream} />
          {[62, 132, 202, 272].map((x) => (
            <g key={x}>
              <rect x={x} y="122" width="62" height="84" fill={C.lt} />
              <rect x={x + 6} y="130" width="50" height="68" fill={C.cream} opacity=".35" />
              <circle cx={x + 52} cy="164" r="2.5" fill={C.dk} />
            </g>
          ))}
          <rect x="45" y="214" width="310" height="16" fill={C.dk} />
          <rect x="55" y="230" width="290" height="140" fill={C.lt} />
          {[65, 137, 209, 281].map((x) => (
            <g key={x}>
              <rect x={x} y="240" width="62" height="120" fill={C.cream} opacity=".28" stroke={C.dk} strokeWidth="2" />
              <circle cx={x + 54} cy="300" r="2.5" fill={C.dk} />
            </g>
          ))}
          <rect x="162" y="232" width="78" height="8" rx="2" fill={C.g2} />
          <path d="M178 235v-12c0-10 18-10 18 0v12" stroke={C.dk} strokeWidth="3" fill="none" />
          <rect x="267" y="236" width="58" height="8" fill={C.dk} />
          <circle cx="281" cy="240" r="4" fill={C.g3} /><circle cx="309" cy="240" r="4" fill={C.g3} />
          <rect x="42" y="370" width="316" height="10" fill={C.dk} />
        </>
      );
    case "sofa":
      return <Sofa />;
    case "table":
      return (<><Table y={270} /><Vase x={200} y={216} s={0.9} /></>);
    case "chair":
      return (<><Chair /><Chair x={-90} /></>);
    case "dining":
      return (
        <>
          <Table y={268} x={60} w={280} /><Vase x={200} y={214} s={0.8} />
          <g transform="translate(-118 0) scale(0.8) translate(50 95)"><Chair /></g>
          <g transform="translate(150 0) scale(0.8) translate(-20 95)"><Chair /></g>
        </>
      );
    case "bedroom":
      return (
        <>
          <rect x="60" y="190" width="280" height="120" rx="6" fill={C.wal} />
          {[90, 130, 170, 210, 250, 290].map((a) => <rect key={a} x={a} y="204" width="24" height="90" rx="3" fill={C.dk} opacity=".35" />)}
          <rect x="50" y="288" width="300" height="52" rx="6" fill={C.cream} />
          <rect x="72" y="266" width="100" height="36" rx="8" fill="#fff" /><rect x="228" y="266" width="100" height="36" rx="8" fill="#fff" />
          <rect x="50" y="314" width="300" height="34" rx="4" fill={C.g1} />
          <rect x="50" y="344" width="300" height="24" rx="3" fill={C.dk} />
          <rect x="62" y="368" width="8" height="12" fill={C.dk} /><rect x="330" y="368" width="8" height="12" fill={C.dk} />
        </>
      );
    case "wardrobe":
      return (
        <>
          <rect x="95" y="90" width="210" height="280" fill={C.lt} />
          <rect x="95" y="90" width="210" height="14" fill={C.wal} />
          <rect x="106" y="116" width="90" height="236" fill="none" stroke={C.wal} strokeWidth="3" /><rect x="204" y="116" width="90" height="236" fill="none" stroke={C.wal} strokeWidth="3" />
          <rect x="184" y="220" width="5" height="40" rx="2" fill={C.dk} /><rect x="211" y="220" width="5" height="40" rx="2" fill={C.dk} />
          <rect x="88" y="370" width="224" height="10" fill={C.dk} />
        </>
      );
    case "accessory":
      return (
        <>
          <rect x="80" y="60" width="90" height="120" fill={C.cream} stroke={C.wal} strokeWidth="6" /><rect x="96" y="76" width="58" height="88" fill={C.g2} />
          <rect x="196" y="190" width="6" height="100" fill={C.wal} /><path d="M170 192h58l-10-46h-38z" fill={C.cream} stroke={C.g3} />
          <rect x="90" y="290" width="220" height="14" rx="2" fill={C.dk} /><rect x="104" y="304" width="8" height="76" fill={C.wal} /><rect x="288" y="304" width="8" height="76" fill={C.wal} />
          <Vase x={130} y={236} s={0.9} /><rect x="238" y="272" width="46" height="18" rx="2" fill={C.rust} />
        </>
      );
    case "custom":
      return (
        <>
          <Chair x={0} />
          <g stroke="#C91520" strokeWidth="1.5" fill="none">
            <path d="M120 180h160M120 174v12M280 174v12" strokeDasharray="0" />
            <path d="M300 205v175M294 205h12M294 380h12" />
          </g>
          <circle cx="200" cy="158" r="0" />
        </>
      );
    default:
      return (
        <>
          <rect x="95" y="58" width="210" height="90" fill={C.lt} /><rect x="200" y="58" width="105" height="90" fill="#B38F6E" />
          {[108, 126, 144, 162, 180].map((a) => <rect key={a} x={a} y="64" width="7" height="78" fill={C.dk} opacity=".5" />)}
          <Sofa s={0.95} x={12} />
          <rect x="120" y="360" width="160" height="12" rx="3" fill={C.dk} /><rect x="132" y="372" width="6" height="8" fill={C.dk} /><rect x="262" y="372" width="6" height="8" fill={C.dk} />
          <rect x="332" y="170" width="5" height="210" fill={C.wal} /><path d="M316 172h37l-8-40h-21z" fill={C.cream} stroke={C.g3} />
        </>
      );
  }
}

export function FurnitureArt({ scene, landscape = false, label }: { scene: Scene; landscape?: boolean; label?: string }) {
  const W = landscape ? 640 : 400, H = landscape ? 440 : 500, floorY = landscape ? 330 : 395;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMid slice" className="h-full w-full" role={label ? "img" : undefined} aria-label={label} aria-hidden={label ? undefined : true}>
      <rect width={W} height={H} fill={C.wall} />
      <rect width={W} height={floorY * 0.62} fill={C.wall2} opacity=".55" />
      <rect y={floorY} width={W} height={H - floorY} fill={C.floor} />
      <ellipse cx={W / 2} cy={floorY + 4} rx="170" ry="9" fill="#000" opacity=".1" />
      <g transform={`translate(${(W - 400) / 2} ${floorY - 380})`}><Objects scene={scene} /></g>
    </svg>
  );
}
