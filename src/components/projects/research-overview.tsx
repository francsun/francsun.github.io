import type { ReactNode } from "react";

const yellow = { top: "#ffe14a", left: "#f0b400", right: "#c88800" };
const purple = { top: "#c4b2ff", left: "#7c62f0", right: "#5436d6" };
const cream = { top: "#f4f0e6", left: "#ddd6c6", right: "#c3baa8" };

function Cube({
  cx,
  cy,
  s,
  top,
  left,
  right,
  shadow = true,
}: {
  cx: number;
  cy: number;
  s: number;
  top: string;
  left: string;
  right: string;
  shadow?: boolean;
}): ReactNode {
  const hw = s * 0.52;
  const hh = s * 0.3;
  const h = s * 0.58;
  return (
    <g>
      {shadow === false ? null : (
        <ellipse cx={cx} cy={cy + hh * 2 + h + 4} rx={hw * 0.95} ry={7} fill="#000" fillOpacity={0.18} />
      )}
      <polygon points={`${cx},${cy} ${cx + hw},${cy + hh} ${cx},${cy + hh * 2} ${cx - hw},${cy + hh}`} fill={top} />
      <polygon
        points={`${cx - hw},${cy + hh} ${cx},${cy + hh * 2} ${cx},${cy + hh * 2 + h} ${cx - hw},${cy + hh + h}`}
        fill={left}
      />
      <polygon
        points={`${cx + hw},${cy + hh} ${cx},${cy + hh * 2} ${cx},${cy + hh * 2 + h} ${cx + hw},${cy + hh + h}`}
        fill={right}
      />
    </g>
  );
}

function Grid({ width, height }: { width: number; height: number }): ReactNode {
  const vx = width / 2;
  const vy = height * 0.42;
  const bottom = height - 18;
  const vertical = Array.from({ length: 9 }, (_, index) => {
    const x = (index / 8) * width;
    return <line key={index} x1={vx} y1={vy} x2={x} y2={bottom} stroke="#313746" strokeWidth={1} />;
  });
  const horizontal = Array.from({ length: 5 }, (_, index) => {
    const t = (index + 1) / 5;
    const y = vy + (bottom - vy) * t * t;
    const half = 18 + t * (width * 0.48);
    return <line key={index} x1={vx - half} y1={y} x2={vx + half} y2={y} stroke="#313746" strokeWidth={1} />;
  });
  return (
    <g>
      <rect width={width} height={height} fill="#15171d" />
      {vertical}
      {horizontal}
    </g>
  );
}

function Monitor({ x, y }: { x: number; y: number }): ReactNode {
  return (
    <g>
      <rect x={x} y={y} width={78} height={52} rx={8} fill="#f5f5f4" />
      <rect x={x + 6} y={y + 6} width={66} height={34} rx={4} fill="#1f2937" />
      <rect x={x + 16} y={y + 16} width={12} height={12} rx={2} fill={yellow.top} />
      <rect x={x + 40} y={y + 12} width={16} height={16} rx={2} fill={purple.left} />
      <rect x={x + 32} y={y + 52} width={14} height={8} fill="#d4d4d8" />
      <rect x={x + 22} y={y + 60} width={34} height={5} rx={2} fill="#a1a1aa" />
    </g>
  );
}

function Mouse({ x, y }: { x: number; y: number }): ReactNode {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect width={28} height={40} rx={14} fill="#e7e5e4" />
      <path d="M14 6 V16" stroke="#a8a29e" />
      <rect x="10" y="7" width="8" height="8" rx="4" fill="#3b82f6" />
    </g>
  );
}

function Tablet({ x, y, rotate = 0 }: { x: number; y: number; rotate?: number }): ReactNode {
  return (
    <g transform={`rotate(${rotate} ${x + 52} ${y + 36})`}>
      <rect x={x} y={y} width={104} height={72} rx={10} fill="#f5f5f4" />
      <rect x={x + 7} y={y + 7} width={90} height={58} rx={6} fill="#1f2937" />
      <rect x={x + 18} y={y + 26} width={16} height={16} rx={2} fill={yellow.top} />
      <rect x={x + 58} y={y + 18} width={22} height={22} rx={3} fill={purple.left} />
      <circle cx={x + 28} cy={y + 34} r={7} fill="#e7e5e4" fillOpacity={0.9} />
    </g>
  );
}

function ArRoom(): ReactNode {
  return (
    <g>
      <rect width={328} height={500} fill="#f3f0ea" />
      <polygon points="156,0 328,0 328,500 214,250 156,28" fill="#e4e0d8" />
      <polygon points="0,292 168,214 328,258 328,500 0,500" fill="#cfcabf" />
      <polyline points="0,292 168,214 328,258" fill="none" stroke="#bdb8ad" strokeWidth={2} />
      <path d="M168 42 V214" stroke="#2ec8e6" strokeWidth={4} strokeLinecap="round" />
      <path d="M168 214 L24 300" stroke="#2ec8e6" strokeWidth={4} strokeLinecap="round" />
      <path d="M168 214 L312 262" stroke="#2ec8e6" strokeWidth={4} strokeLinecap="round" />
    </g>
  );
}

function HeldTablet(): ReactNode {
  return (
    <g transform="translate(168 328) rotate(-10)">
      <ellipse cx="16" cy="52" rx="24" ry="14" fill="#f0cbb4" />
      <ellipse cx="102" cy="56" rx="24" ry="14" fill="#f0cbb4" />
      <rect x="6" y="4" width="112" height="76" rx="12" fill="#f7f7f5" />
      <rect x="14" y="12" width="96" height="60" rx="7" fill="#243044" />
      <rect x="28" y="30" width="18" height="18" rx="2" fill={yellow.top} />
      <rect x="62" y="22" width="24" height="24" rx="3" fill={purple.left} />
    </g>
  );
}

function DarkPanel({
  x,
  label,
  children,
}: {
  x: number;
  label: string;
  children: ReactNode;
}): ReactNode {
  return (
    <g>
      <g transform={`translate(${x} 16)`}>
        <clipPath id={`clip-${label.replace(/\s/g, "")}`}>
          <rect width={328} height={500} rx={28} />
        </clipPath>
        <g clipPath={`url(#clip-${label.replace(/\s/g, "")})`}>
          <Grid width={328} height={500} />
          {children}
        </g>
      </g>
      <text x={x + 164} y={556} textAnchor="middle" className="fill-foreground" fontSize={17} fontWeight={500}>
        {label}
      </text>
    </g>
  );
}

function ControlScene(): ReactNode {
  return (
    <svg viewBox="0 0 1080 607" className="block h-full w-full font-sans" role="img" aria-label="Mouse, touch, and handheld AR placement">
      <DarkPanel x={28} label="Mouse">
        <Cube cx={118} cy={168} s={86} {...yellow} />
        <Cube cx={214} cy={78} s={108} {...purple} />
        <Monitor x={196} y={300} />
        <Mouse x={150} y={392} />
      </DarkPanel>
      <DarkPanel x={376} label="Touch">
        <Cube cx={118} cy={168} s={86} {...yellow} />
        <Cube cx={214} cy={78} s={108} {...purple} />
        <Tablet x={112} y={318} rotate={-6} />
      </DarkPanel>
      <g>
        <g transform="translate(724 16)">
          <clipPath id="clip-HandheldAR">
            <rect width={328} height={500} rx={28} />
          </clipPath>
          <g clipPath="url(#clip-HandheldAR)">
            <ArRoom />
            <Cube cx={96} cy={228} s={76} {...yellow} />
            <Cube cx={236} cy={108} s={92} {...purple} />
            <HeldTablet />
          </g>
        </g>
        <text x={888} y={556} textAnchor="middle" className="fill-foreground" fontSize={17} fontWeight={500}>
          Handheld AR
        </text>
      </g>
    </svg>
  );
}

function Knob({ cx, cy, s, color }: { cx: number; cy: number; s: number; color: string }): ReactNode {
  return <Cube cx={cx} cy={cy} s={s} top={color} left={color} right={color} shadow={false} />;
}

function FaceAxes({ cx, cy, s }: { cx: number; cy: number; s: number }): ReactNode {
  const hw = s * 0.52;
  const hh = s * 0.3;
  const depth = s * 0.58;
  const stem = s * 0.46;
  const knob = s * 0.2;
  const topX = cx;
  const topY = cy + hh;
  const leftX = cx - hw;
  const sideY = cy + hh + depth * 0.42;
  const rightX = cx + hw;
  const topDrop = knob * 1.18;
  const sideDrop = knob * 0.55;
  return (
    <g strokeWidth={3.5} strokeLinecap="round">
      <line x1={topX} y1={topY} x2={topX} y2={topY - stem} stroke="#3cbf7a" />
      <Knob cx={topX} cy={topY - stem - topDrop} s={knob} color="#3cbf7a" />
      <line x1={leftX} y1={sideY} x2={leftX - stem} y2={sideY} stroke="#e85d4c" />
      <Knob cx={leftX - stem} cy={sideY - sideDrop} s={knob} color="#e85d4c" />
      <line x1={rightX} y1={sideY} x2={rightX + stem} y2={sideY} stroke="#3b82f6" />
      <Knob cx={rightX + stem} cy={sideY - sideDrop} s={knob} color="#3b82f6" />
    </g>
  );
}

function DofArt(): ReactNode {
  return (
    <svg viewBox="0 0 640 480" className="block aspect-[4/3] h-full w-full" role="img" aria-label="1DoF and 3DoF translation">
      <rect width={640} height={480} fill="#f6f5f2" />
      <Cube cx={176} cy={118} s={132} {...cream} />
      <FaceAxes cx={176} cy={118} s={132} />
      <text x={176} y={400} textAnchor="middle" fill="#57534e" fontSize={18} fontWeight={500}>
        1DoF
      </text>
      <Cube cx={456} cy={138} s={132} {...cream} />
      <text x={456} y={400} textAnchor="middle" fill="#57534e" fontSize={18} fontWeight={500}>
        3DoF
      </text>
    </svg>
  );
}

function HeadsetScene({ compact }: { compact: boolean }): ReactNode {
  return (
    <div className={compact ? "grid h-full grid-cols-2 gap-1.5 p-1.5" : "grid grid-cols-2 gap-3 sm:gap-4"}>
      <div className={compact ? "relative min-h-0" : "flex flex-col gap-2.5"}>
        <img
          src="/works/research-overview/hololens.jpg"
          alt=""
          className={
            compact
              ? "h-full w-full rounded-xl object-cover object-center"
              : "aspect-[4/3] w-full rounded-[1.6rem] object-cover object-center"
          }
        />
        {compact ? (
          <span className="absolute bottom-2 left-2 rounded-full bg-black/60 px-2 py-0.5 text-[11px] font-medium text-white">
            HoloLens 2
          </span>
        ) : (
          <p className="text-center text-[15px] font-medium tracking-tight text-foreground">HoloLens 2</p>
        )}
      </div>
      <div className={compact ? "relative min-h-0 overflow-hidden rounded-xl bg-[#f6f5f2]" : "flex flex-col gap-2.5"}>
        <div className={compact ? "h-full" : "overflow-hidden rounded-[1.6rem] bg-[#f6f5f2]"}>
          <DofArt />
        </div>
        {compact ? (
          <span className="absolute bottom-2 left-2 rounded-full bg-black/60 px-2 py-0.5 text-[11px] font-medium text-white">
            1DoF and 3DoF
          </span>
        ) : (
          <p className="text-center text-[15px] font-medium tracking-tight text-foreground">1DoF and 3DoF</p>
        )}
      </div>
    </div>
  );
}

const REHAB = [
  { src: "/works/research-overview/rehab-1.jpg", label: "Cube" },
  { src: "/works/research-overview/rehab-2.jpg", label: "Controller" },
  { src: "/works/research-overview/rehab-3.jpg", label: "Bare hand" },
] as const;

const VR = [
  { src: "/works/research-overview/vr-1.jpg", label: "Hand gestures" },
  { src: "/works/research-overview/vr-2.jpg", label: "Controllers" },
  { src: "/works/research-overview/vr-3.jpg", label: "Tangible tools" },
] as const;

function PhotoRow({
  panels,
  compact,
  frame,
  compactFrame = "h-full w-full rounded-xl object-cover object-center",
}: {
  panels: readonly { src: string; label: string }[];
  compact: boolean;
  frame: string;
  compactFrame?: string;
}): ReactNode {
  return (
    <div className={compact ? "grid h-full grid-cols-3 gap-1.5 p-1.5" : "grid grid-cols-3 gap-3 sm:gap-4"}>
      {panels.map((panel) => (
        <div key={panel.label} className={compact ? "relative min-h-0" : "flex flex-col gap-2.5"}>
          <img
            src={panel.src}
            alt=""
            className={compact ? compactFrame : frame}
          />
          {compact ? (
            <span className="absolute bottom-2 left-2 rounded-full bg-black/60 px-2 py-0.5 text-[11px] font-medium text-white">
              {panel.label}
            </span>
          ) : (
            <p className="text-center text-[15px] font-medium tracking-tight text-foreground">{panel.label}</p>
          )}
        </div>
      ))}
    </div>
  );
}

function RehabPhotos({ compact }: { compact: boolean }): ReactNode {
  return (
    <PhotoRow
      panels={REHAB}
      compact={compact}
      frame="aspect-[4/3] w-full rounded-2xl object-cover object-center"
      compactFrame="h-full w-full rounded-xl object-cover object-[center_28%]"
    />
  );
}

function VrPhotos({ compact }: { compact: boolean }): ReactNode {
  return (
    <PhotoRow
      panels={VR}
      compact={compact}
      frame="aspect-[7/10] w-full rounded-2xl object-cover object-center"
    />
  );
}

const CAPTIONS: Record<string, string> = {
  "feeling-of-control":
    "The same placement, on a mouse, a touchscreen, and handheld AR. Each screen runs in 1DoF and in 3DoF.",
  "handheld-ar-rehabilitation":
    "One person, three ways to move the object: a matched cube, a controller, and the bare hand.",
  "head-mounted-ar-rehabilitation":
    "HoloLens 2. 1DoF moves one axis at a time. 3DoF carries the object freely.",
  "vr-table-exergames":
    "The same vehicle, on a rehabilitation table. A hand grasp, a controller, and a tangible tool.",
};

export function researchOverviewCaption(slug: string): string | undefined {
  return CAPTIONS[slug];
}

export function ResearchOverview({
  slug,
  compact = false,
}: {
  slug: string;
  compact?: boolean;
}): ReactNode {
  if (slug === "handheld-ar-rehabilitation") return <RehabPhotos compact={compact} />;
  if (slug === "feeling-of-control") return <ControlScene />;
  if (slug === "head-mounted-ar-rehabilitation") return <HeadsetScene compact={compact} />;
  if (slug === "vr-table-exergames") return <VrPhotos compact={compact} />;
  return null;
}
