"use client";
import { decoStyle, useBrand } from "@/lib/brand";
import { KIND_DECOS } from "@/lib/decorations";
import { useTheme } from "@/lib/theme";

const TEE_PATH = "M66 18 Q100 36 134 18 L184 44 Q188 48 186 53 L168 92 Q165 96 160 94 L148 88 L148 186 Q148 192 142 192 L58 192 Q52 192 52 186 L52 88 L40 94 Q35 96 32 92 L14 53 Q12 48 16 44 Z";

function Tee({ id, fill, collar, seam }: { id: string; fill: string; collar: string; seam: string }) {
  return (
    <>
      <defs>
        <linearGradient id={id} x1="0" x2="1">
          <stop offset="0" stopColor="#000" stopOpacity=".16" /><stop offset=".25" stopColor="#000" stopOpacity="0" />
          <stop offset=".75" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#000" stopOpacity=".18" />
        </linearGradient>
      </defs>
      <path d={TEE_PATH} fill={fill} />
      <path d={TEE_PATH} fill={`url(#${id})`} />
      <path d="M66 18 Q100 44 134 18" fill="none" stroke={collar} strokeWidth="7" strokeLinecap="round" />
      <path d="M70 22 Q100 44 130 22" fill="none" stroke={seam} strokeWidth="1" strokeDasharray="2 2" />
      <path d="M52 88 L52 60 M148 88 L148 60" stroke={seam} strokeWidth="1" opacity=".6" />
      <path d="M36 86 L50 80 M164 86 L150 80" stroke={seam} strokeWidth="1.2" strokeDasharray="2.5 2" />
      <path d="M56 184 L144 184" stroke={seam} strokeWidth="1.2" strokeDasharray="3 2" />
      <path d="M70 120 Q84 140 72 168" fill="none" stroke="#000" strokeOpacity=".07" strokeWidth="6" strokeLinecap="round" />
      <path d="M128 110 Q118 130 130 160" fill="none" stroke="#000" strokeOpacity=".06" strokeWidth="5" strokeLinecap="round" />
    </>
  );
}

function Fold({ y, fill, edge }: { y: number; fill: string; edge: string }) {
  return (
    <g transform={`translate(0 ${y})`}>
      <rect x="20" y="0" width="160" height="34" rx="6" fill={fill} />
      <rect x="20" y="0" width="160" height="34" rx="6" fill="none" stroke={edge} strokeWidth="1.2" />
      <path d="M80 0 Q100 14 120 0" fill="none" stroke={edge} strokeWidth="3" />
      <path d="M26 28 L174 28" stroke={edge} strokeWidth="1" strokeDasharray="3 2" />
      <path d="M40 6 L40 30 M160 6 L160 30" stroke="#000" strokeOpacity=".08" strokeWidth="2" />
    </g>
  );
}

const fab = "fab absolute opacity-[var(--fabop)] [filter:drop-shadow(0_12px_18px_rgba(30,20,10,.28))_drop-shadow(0_2px_3px_rgba(30,20,10,.18))]";

export function Backdrop() {
  const { brand } = useBrand();
  const { kind } = useTheme();
  const custom = brand.decos.filter((d) => d.src);
  const mine = brand.use && custom.length > 0;
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {brand.tex !== "none" && (
        <div className={`absolute inset-0 ${brand.tex === "img" ? "" : `tx-${brand.tex}`}`} style={{ opacity: brand.texOp / 100 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          {brand.tex === "img" && brand.texImg && <img src={brand.texImg} alt="" className="absolute inset-0 h-full w-full object-cover" />}
        </div>
      )}
      <div className="aur a1" /><div className="aur a2" />

      {!mine && kind !== "tees" && kind !== "none" && KIND_DECOS[kind].map((d, i) => (
        <div key={`${kind}-${i}`} className={fab} style={d.style} dangerouslySetInnerHTML={{ __html: d.svg }} />
      ))}
      {mine ? custom.map((d, i) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img key={i} src={d.src} alt="" className={fab} style={decoStyle(d)} />
      )) : kind === "tees" && (
        <>
          <div className={fab} style={{ left: -30, bottom: -40, width: 250, height: 250, transform: "rotate(-10deg)" }}>
            <svg width="100%" height="100%" viewBox="0 0 200 200" preserveAspectRatio="xMidYMid meet">
              <Tee id="fx-tee-g" fill="#E4DCCB" collar="#D3C9B4" seam="#8C826F" />
              <g opacity=".85">
                <circle cx="100" cy="92" r="16" fill="none" stroke="#B4532E" strokeWidth="3" />
                <text x="100" y="98" textAnchor="middle" fontFamily="Arial Black,Arial" fontWeight="900" fontSize="15" fill="#B4532E">FS</text>
              </g>
            </svg>
          </div>
          <div className={fab} style={{ right: -40, top: 80, width: 210, height: 240, transform: "rotate(7deg)" }}>
            <svg width="100%" height="100%" viewBox="0 0 200 230" preserveAspectRatio="xMidYMid meet">
              <path d="M100 30 L100 14 Q100 6 108 6 Q116 6 116 14" fill="none" stroke="#9A9AA2" strokeWidth="4" strokeLinecap="round" />
              <path d="M100 30 L24 58 Q18 61 24 62 L176 62 Q182 61 176 58 Z" fill="#C8A56C" stroke="#8E7140" strokeWidth="2" />
              <g transform="translate(0 34)">
                <Tee id="fx-tee2-g" fill="#26262B" collar="#3A3A42" seam="#6B6B75" />
                <text x="100" y="86" textAnchor="middle" fontFamily="Georgia,serif" fontStyle="italic" fontSize="13" fill="#E9E2D4">Fallen</text>
                <text x="100" y="103" textAnchor="middle" fontFamily="Arial Black,Arial" fontWeight="900" fontSize="15" letterSpacing="2" fill="#CFE34B">SAINTS</text>
              </g>
            </svg>
          </div>
          <div className={fab} style={{ left: "31%", top: -50, width: 90, height: 150, transform: "rotate(12deg)" }}>
            <svg width="100%" height="100%" viewBox="0 0 120 200" preserveAspectRatio="xMidYMid meet">
              <path d="M60 4 C40 20 76 30 60 52" fill="none" stroke="#7A6248" strokeWidth="2" />
              <path d="M28 50 L60 34 L92 50 L92 186 Q92 194 84 194 L36 194 Q28 194 28 186 Z" fill="#CDAE7E" />
              <path d="M28 50 L60 34 L92 50 L92 186 Q92 194 84 194 L36 194 Q28 194 28 186 Z" fill="none" stroke="#9C7F52" strokeWidth="1.5" />
              <circle cx="60" cy="52" r="5" fill="#F2EBDD" stroke="#9C7F52" />
              <text x="60" y="98" textAnchor="middle" fontFamily="Arial" fontWeight="700" fontSize="30" fill="#3E2E18">M</text>
              <text x="60" y="118" textAnchor="middle" fontFamily="Arial" fontSize="8" letterSpacing="1" fill="#5A4426">100% COTTON</text>
              <text x="60" y="130" textAnchor="middle" fontFamily="Arial" fontSize="8" fill="#5A4426">240 GSM</text>
              <g fill="#3E2E18">
                {[[38, 2], [42, 1], [45, 3], [50, 1], [53, 2], [57, 1], [60, 3], [65, 1], [68, 2], [72, 1], [75, 3], [80, 2]].map(([x, w]) => <rect key={x} x={x} y="144" width={w} height="26" />)}
              </g>
              <text x="60" y="181" textAnchor="middle" fontFamily="Arial" fontSize="7" fill="#5A4426">₹1,799</text>
            </svg>
          </div>
          <div className={fab} style={{ right: "13%", bottom: -38, width: 210, height: 150, transform: "rotate(-3deg)" }}>
            <svg width="100%" height="100%" viewBox="0 0 200 140" preserveAspectRatio="xMidYMid meet">
              <Fold y={100} fill="#3A5580" edge="#26395A" />
              <Fold y={66} fill="#B4532E" edge="#7E3820" />
              <Fold y={32} fill="#DCD4C4" edge="#9C927E" />
              <Fold y={0} fill="#2A2A2F" edge="#55555E" />
            </svg>
          </div>
        </>
      )}
    </div>
  );
}
